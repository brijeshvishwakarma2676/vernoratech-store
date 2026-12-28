import { toggleSaved, useSaved } from '../lib/saved.js'

export default function SaveButton({ design, label = false, className = '' }) {
  const saved = useSaved().includes(design.slug)
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={label ? undefined : `Save ${design.name}`}
      onClick={() => toggleSaved(design.slug)}
      className={className}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill={saved ? '#224797' : 'none'}
        stroke={saved ? '#224797' : 'currentColor'}
        strokeWidth="2"
        strokeLinejoin="round"
        aria-hidden="true"
        className={saved ? 'heart-pop' : undefined}
      >
        <path d="M12 20.5 3.8 12.4a5.2 5.2 0 0 1 7.4-7.3l.8.8.8-.8a5.2 5.2 0 0 1 7.4 7.3z" />
      </svg>
      {label && (saved ? 'Saved' : 'Save')}
    </button>
  )
}
