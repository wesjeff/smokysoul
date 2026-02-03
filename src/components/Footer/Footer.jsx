import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="section-inner footer__inner">

        {/* Instagram CTA */}
        <a
          href="https://www.instagram.com/smokysoul.pizza/"
          target="_blank"
          rel="noopener noreferrer"
          className="footer__insta-btn"
          aria-label="Follow us on Instagram"
        >
          <svg className="footer__insta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
            <circle cx="12" cy="12" r="5"/>
            <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
          </svg>
          <span>Follow Us</span>
        </a>

        {/* Info lines */}
        <p className="footer__line">Knoxville, TN</p>
        <p className="footer__line">Pop-ups &amp; private events</p>

        {/* Copyright */}
        <p className="footer__copy">
          &copy; {new Date().getFullYear()} Smoky Soul Pizza. All rights reserved.
        </p>
      </div>
    </footer>
  )
}