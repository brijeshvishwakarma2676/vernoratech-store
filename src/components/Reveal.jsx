import { useLayoutEffect, useRef } from 'react'

// Only the very first page animates its opening screen. Later pages show theirs at once, or they would blink.
let firstPage = true
setTimeout(() => (firstPage = false), 1500)

// Fades content up the first time it is reached. `order` staggers items in the same row.
export default function Reveal({ as = 'div', order = 0, className = '', ...props }) {
  const Tag = as
  const ref = useRef(null)

  useLayoutEffect(() => {
    const el = ref.current
    const top = el.getBoundingClientRect().top
    // A new page starts scrolled to the top, but this runs just before that happens.
    if (!firstPage && Math.min(top, top + window.scrollY) < window.innerHeight) {
      el.classList.add('ready')
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Also show anything already scrolled past, such as after a jump link.
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return
        el.classList.add('seen')
        observer.disconnect()
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return <Tag ref={ref} className={`reveal ${className}`} style={{ '--order': order }} {...props} />
}
