// `instant` shows the small version from the design cards until the sharper one has loaded.
export default function Preview({ src, mobile = false, sizes, instant = false, style, ...props }) {
  const widths = mobile ? [280] : [480, 800]
  const variants = widths.map((w) => '/previews/' + w + src + ' ' + w + 'w')
  variants.push(src + (mobile ? ' 585w' : ' 1280w'))
  return (
    <img
      {...props}
      style={
        instant && import.meta.env.PROD
          ? { ...style, background: `url(/previews/${widths[0]}${src}) center / cover` }
          : style
      }
      src={src}
      srcSet={import.meta.env.PROD ? variants.join(', ') : undefined}
      sizes={sizes}
    />
  )
}
