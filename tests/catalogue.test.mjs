import test from 'node:test'
import assert from 'node:assert/strict'
import { access } from 'node:fs/promises'
import { businesses, products, getProduct } from '../src/data/products.js'
import { formatPrice, whatsappLink } from '../src/lib/enquiry.js'
import { parseSaved } from '../src/lib/saved.js'

test('All designs have distinct slugs and local screenshots', async () => {
  assert.equal(new Set(products.map(p => p.slug)).size, products.length)
  for (const product of products) {
    assert.match(product.slug, /^[a-z0-9-]+$/)
    await access('public' + product.image)
    if (product.mobileImage) await access('public' + product.mobileImage)
    if (product.liveUrl) assert.equal(new URL(product.liveUrl).protocol, 'https:')
  }
})

test('Every business picker option resolves to a design', () => {
  for (const [,slug] of businesses) assert.ok(getProduct(slug), slug)
})

test('Price fallback and enquiry link encoding', () => {
  assert.equal(formatPrice(null), 'Ask for price')
  assert.equal(formatPrice(14999), 'From ₹14,999')
  const message = 'Quote for a salon & spa?\n₹25,000'
  assert.equal(new URL(whatsappLink(message)).searchParams.get('text'), message)
})

test('Saved designs ignore broken, repeated and removed entries', () => {
  assert.deepEqual(parseSaved('["harmony-studio","harmony-studio","gone"]'), ['harmony-studio'])
  assert.deepEqual(parseSaved('not json'), [])
  assert.deepEqual(parseSaved(null), [])
})
