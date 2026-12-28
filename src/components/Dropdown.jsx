import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Preview from './Preview'

const GAP = 8

// Opens towards the side with more room and stays inside the screen.
function placeNear(button) {
  const box = button.getBoundingClientRect()
  const screenWidth = document.documentElement.clientWidth
  const below = window.innerHeight - box.bottom
  const up = below < 300 && box.top > below
  const width = Math.min(Math.max(box.width, 290), screenWidth - GAP * 2)
  const center = box.left + box.width / 2 - width / 2
  const left = box.width >= width ? box.left : center
  return {
    width,
    left: Math.min(Math.max(left, GAP), screenWidth - width - GAP),
    maxHeight: Math.min((up ? box.top : below) - GAP * 2, 400),
    transformOrigin: up ? 'bottom' : 'top',
    ...(up ? { bottom: window.innerHeight - box.top + GAP } : { top: box.bottom + GAP }),
  }
}

/**
 * options: [{ value, label, note?, image? }]
 * `children` replaces the button text. Focus stays on the button; the list follows the keyboard.
 */
export default function Dropdown({ id, options, value, onChange, onOpen, className = '', children, ...props }) {
  const [place, setPlace] = useState(null)
  const [active, setActive] = useState(0)
  const button = useRef(null)
  const list = useRef(null)
  const typed = useRef({ text: '', at: 0 })
  const listId = useId()
  const open = place !== null
  const selected = Math.max(0, options.findIndex((o) => o.value === value))

  const show = () => {
    typed.current = { text: '', at: 0 }
    setActive(selected)
    setPlace(placeNear(button.current))
    onOpen?.()
  }
  const close = () => setPlace(null)
  const choose = (i) => {
    close()
    if (options[i].value !== value) onChange(options[i].value)
  }

  useEffect(() => {
    if (!open) return
    const outside = (e) => {
      if (!list.current?.contains(e.target) && !button.current?.contains(e.target)) setPlace(null)
    }
    const resized = () => setPlace(null)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('scroll', outside, true)
    window.addEventListener('resize', resized)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('scroll', outside, true)
      window.removeEventListener('resize', resized)
    }
  }, [open])

  useEffect(() => {
    if (open) list.current.children[active]?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
  }, [open, active])

  const onKeyDown = (e) => {
    const last = options.length - 1
    const moves = {
      ArrowDown: Math.min(active + 1, last),
      ArrowUp: Math.max(active - 1, 0),
      Home: 0,
      End: last,
    }
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault()
        show()
      }
      return
    }
    if (e.key in moves) {
      e.preventDefault()
      setActive(moves[e.key])
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      choose(active)
    } else if (e.key === 'Escape') {
      e.preventDefault()
      close()
    } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      // Typing jumps to a matching word: "clin" finds "I run a clinic".
      const now = performance.now()
      const text = (now - typed.current.at < 800 ? typed.current.text : '') + e.key.toLowerCase()
      typed.current = { text, at: now }
      const match = options.findIndex((o) =>
        o.label.toLowerCase().split(/\s+/).some((word) => word.startsWith(text)),
      )
      if (match >= 0) setActive(match)
    }
  }

  return (
    <>
      <button
        {...props}
        ref={button}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        className={`dropdown ${className}`}
        onClick={() => (open ? close() : show())}
        onKeyDown={onKeyDown}
        onBlur={close}
      >
        <span className="min-w-0">{children ?? options[selected].label}</span>
        <svg width="14" height="9" className="chevron" aria-hidden="true">
          <path d="M1 1L7 7L13 1" stroke="currentColor" strokeWidth="2" fill="none" />
        </svg>
      </button>
      {open &&
        createPortal(
          <ul
            ref={list}
            id={listId}
            role="listbox"
            className="dropdown-list"
            style={place}
            // Keeps focus on the button so the keyboard keeps working.
            onMouseDown={(e) => e.preventDefault()}
          >
            {options.map((option, i) => (
              <li
                key={option.value}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === selected}
                data-active={i === active || undefined}
                // A list opening under a resting mouse also reports a move, but with no distance.
                onPointerMove={(e) => {
                  if (i !== active && (e.movementX || e.movementY)) setActive(i)
                }}
                onClick={() => choose(i)}
              >
                {option.image && (
                  <Preview src={option.image} alt="" width="1280" height="800" sizes="64px" />
                )}
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{option.label}</span>
                  {option.note && <span className="block truncate text-sm text-navy-soft">{option.note}</span>}
                </span>
                {i === selected && (
                  <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
                    <path d="M2 7.5 6.5 12 16 2" stroke="#224797" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </li>
            ))}
          </ul>,
          document.body,
        )}
    </>
  )
}
