import './Header.css'

export function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <a href="/" className="header-logo">
          <span className="header-logo-text">TutorHub</span>
        </a>
        <nav className="header-nav">
          <a href="/find">Find tutors</a>
          <a href="/business">For business</a>
          <a href="/progress">Proven Progress</a>
          <a href="/become">Become a tutor</a>
          <a href="/messages">Messages</a>
          <a href="/help">Help</a>
        </nav>
        <div className="header-actions">
          <div className="header-lang">
            <span>English, USD</span>
          </div>
          <button type="button" className="btn btn-ghost">
            Log In
          </button>
        </div>
      </div>
    </header>
  )
}
