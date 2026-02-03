import { useState, useEffect } from 'react'
import client from '../../contentful.js'
import './Menu.css'

/* ── helpers ── */
function getAssetUrl(entry) {
  // Contentful returns protocol-relative URLs like //images.ctfassets.net/…
  const url = entry?.fields?.menuFile?.fields?.file?.url
  return url ? `https:${url}` : null
}

function getContentType(entry) {
  return entry?.fields?.menuFile?.fields?.file?.contentType || ''
}

function isPdf(entry) {
  return getContentType(entry) === 'application/pdf'
}

/* ── MenuCard component ── */
function MenuCard({ entry }) {
  const url   = getAssetUrl(entry)
  const label = entry?.fields?.menuLabel || 'Menu'
  const pdf   = isPdf(entry)

  if (!url) return null // skip broken entries silently

  return (
    <div className="menu-card">
      {pdf ? (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="menu-card__pdf-btn"
          download
        >
          <span className="menu-card__pdf-icon">📄</span>
          <span>Download Menu</span>
        </a>
      ) : (
        <img
          src={url}
          alt={label}
          className="menu-card__img"
        />
      )}

      <h3 className="menu-card__label">{label}</h3>
    </div>
  )
}

/* ── Menu section ── */
export default function Menu() {
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    client
      .getEntries({ content_type: 'menu' })
      .then((res) => {
        setEntries(res.items)
        setLoading(false)
      })
      .catch((err) => {
        console.error('Contentful fetch error:', err)
        setError('Something went wrong loading the menu. Please try again later.')
        setLoading(false)
      })
  }, [])

  return (
    <section className="menu" id="menu">
      <div className="section-inner">
        <h2 className="section-heading">THE MENU</h2>
        <div className="peach-divider" />

        {loading && (
          <p className="menu__status">Loading menu…</p>
        )}

        {error && (
          <p className="menu__status menu__status--error">
            {error}
          </p>
        )}

        {!loading && !error && (
          <div className="menu__grid">
            {entries.length === 0 ? (
              <p className="menu__status">
                No menu items yet — check back soon!
              </p>
            ) : (
              entries.map((entry) => (
                <MenuCard
                  key={entry.sys.id}
                  entry={entry}
                />
              ))
            )}
          </div>
        )}
      </div>
    </section>
  )
}
