import { useState } from 'react'

export default function ShareButton({ design }) {
  const [note, setNote] = useState('')

  const share = async () => {
    const url = `${window.location.origin}/designs/${design.slug}`
    try {
      if (navigator.share) {
        await navigator.share({ title: design.name, url })
        return
      }
      await navigator.clipboard.writeText(url)
      setNote('Link copied')
    } catch (error) {
      // Closing the phone's share sheet is not a failure.
      if (error.name !== 'AbortError') setNote(`Copy this link: ${url}`)
    }
  }

  return (
    <>
      <button type="button" onClick={share} className="link tap">
        Share
      </button>
      <span role="status" className="min-w-0 self-center break-all text-navy-soft">
        {note}
      </span>
    </>
  )
}
