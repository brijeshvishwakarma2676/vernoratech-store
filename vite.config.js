import process from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import sharp from 'sharp'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { products } from './src/data/products.js'

// Generate responsive variants only in production. Originals remain available for larger screens.
function previews() {
  return {
    name: 'responsive-previews',
    apply: 'build',
    async generateBundle() {
      for (const { image, mobileImage } of products) {
        for (const [source, width] of [
          [image, 480],
          [image, 800],
          [mobileImage, 280],
        ]) {
          if (!source) continue
          const buffer = await sharp('public' + source)
            .resize(width)
            .webp({ quality: 82 })
            .toBuffer()
          this.emitFile({
            type: 'asset',
            fileName: 'previews/' + width + source,
            source: buffer,
          })
        }
      }
    },
  }
}

// WhatsApp and other apps do not run JavaScript, so each design gets its own HTML with preview tags.
// Picture previews need a full address: SITE_URL wins, then Vercel's address, then our own domain.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl = (process.env.SITE_URL || (host ? `https://${host}` : 'https://www.vernoratech.in')).replace(/\/$/, '')
const escape = (text) =>
  text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

function linkPreviews() {
  let outDir
  return {
    name: 'link-previews',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    async closeBundle() {
      const html = await readFile(`${outDir}/index.html`, 'utf8')
      const page = (title, description, path, image) => {
        const tags = [
          ['og:type', 'website'],
          ['og:title', title],
          ['og:description', description],
          ...(siteUrl
            ? [
                ['og:url', siteUrl + path],
                ['og:image', `${siteUrl}/share/${image}.jpg`],
              ]
            : []),
        ].map(([key, value]) => `    <meta property="${key}" content="${escape(value)}" />`)
        return html
          .replace(/(<meta name="description" content=")[^"]*/, (_, start) => start + escape(description))
          .replace('  </head>', `${tags.join('\n')}\n  </head>`)
      }
      await mkdir(`${outDir}/share`, { recursive: true })
      await Promise.all(
        products.map(async ({ slug, name, summary, image }) => {
          await sharp('public' + image)
            .resize(1200, 630, { position: 'top' })
            .jpeg({ quality: 80 })
            .toFile(`${outDir}/share/${slug}.jpg`)
          await mkdir(`${outDir}/designs/${slug}`, { recursive: true })
          await writeFile(
            `${outDir}/designs/${slug}/index.html`,
            page(`${name}: website design`, summary, `/designs/${slug}`, slug),
          )
        }),
      )
      const description = html.match(/<meta name="description" content="([^"]*)/)[1]
      await writeFile(
        `${outDir}/index.html`,
        page('VernoraTech: websites for your business', description, '/', products[0].slug),
      )
    },
  }
}

export default defineConfig({ plugins: [react(), tailwindcss(), previews(), linkPreviews()] })
