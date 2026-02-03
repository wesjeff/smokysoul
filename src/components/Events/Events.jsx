import { useState, useEffect } from 'react'
import client from '../../contentful.js'
import './Events.css'

export default function Events() {
  const [info,    setInfo   ] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError  ] = useState(null)

  useEffect(() => {
    client
      .getEntries({ content_type: 'siteInfo' })
      .then((res) => {
        if (res.items.length > 0) setInfo(res.items[0].fields)
        setLoading(false)
      })
      .catch((err) => {
        console.error('Contentful fetch error:', err)
        setError(true)
        setLoading(false)
      })
  }, [])

  /* helper: only render a block if the value is truthy */
  const val = (key) => info?.[key]?.trim?.() || info?.[key] || ''

  return (
    <section className="events" id="events">
      <div className="section-inner events__inner">
        <h2 className="section-heading">POP-UPS & EVENTS</h2>
        <div className="peach-divider" />

        {loading && <p className="events__status">Loading…</p>}
        {error   && <p className="events__status">Something went wrong. Check back soon!</p>}

        {!loading && !error && info && (
          <div className="events__blocks">

            {/* Pop-up Date */}
            {val('popUpDate') && (
              <div className="events__block">
                <span className="events__block-label">📅 Next Pop-up</span>
                <span className="events__block-value">{val('popUpDate')}</span>
              </div>
            )}

            {/* Pop-up Location — tappable Google Maps link */}
            {val('popUpLocation') && (
              <div className="events__block">
                <span className="events__block-label">📍 Location</span>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(val('popUpLocation'))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="events__block-value events__block-value--link"
                >
                  {val('popUpLocation')}
                </a>
              </div>
            )}

            {/* Upcoming Events (free-text) */}
            {val('upcomingEvents') && (
              <div className="events__block">
                <span className="events__block-label">🗓 Upcoming</span>
                <span className="events__block-value">{val('upcomingEvents')}</span>
              </div>
            )}
          </div>
        )}

        {!loading && !error && !info && (
          <p className="events__status">No events posted yet — stay tuned!</p>
        )}
      </div>
    </section>
  )
}