// Makes a card's picture grow into the design page. Only that picture moves, so nothing else has to pause.
let from = null

export const rememberPicture = (el) => {
  from = { rect: el.getBoundingClientRect(), at: performance.now() }
}

export const growFromCard = (el) => {
  if (!from || performance.now() - from.at > 1500) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const to = el.getBoundingClientRect()
  // The new page is about to scroll to the top, so measure its position as if it already had.
  const x = from.rect.left - to.left
  const y = from.rect.top - (to.top + window.scrollY)
  const animation = el.animate(
    [
      { transformOrigin: '0 0', transform: `translate(${x}px, ${y}px) scale(${from.rect.width / to.width})` },
      { transformOrigin: '0 0', transform: 'none' },
    ],
    { duration: 420, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
  )
  return () => animation.cancel()
}
