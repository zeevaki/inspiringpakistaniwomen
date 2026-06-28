// WomanProfile.jsx
//
// Photo treatment strategy:
// 1. img gets filter: grayscale(100%) — strips any remaining color
// 2. A div overlay sits on top with background: accent-color
//    and mix-blend-mode: color — this tints the grey tones with her color
//    while preserving all the light/shadow detail underneath
// 3. The result: each woman looks like a different color photograph
//    taken in the same artistic style

export default function WomanProfile({ woman }) {
  return (
    <article className="profile" style={{ '--accent': woman.accent, '--color': woman.color }}>

      {/* ── Photo + Identity (side by side when photo exists) ── */}
      <div className={`profile-top ${woman.photo ? 'has-photo' : ''}`}>

        <header className="profile-header">
          <div className="profile-meta">
            <span className="profile-category" style={{ color: woman.accent }}>
              {woman.category}
            </span>
            <span className="profile-years">{woman.years}</span>
          </div>
          <h2 className="profile-name">{woman.name}</h2>
          <p className="profile-urdu">{woman.urdu}</p>
          <p className="profile-tagline">{woman.tagline}</p>

          {woman.photo && (
            <blockquote className="profile-quote inline-quote">
              <p>{woman.quote}</p>
              <cite>— {woman.quoteSource}</cite>
            </blockquote>
          )}
        </header>

        {woman.photo && (
          <div className="photo-wrap">
            <img src={woman.photo} alt={woman.name} className="photo-img" />
          </div>
        )}
      </div>

      {/* ── Quote (full width, only when no photo) ── */}
      {!woman.photo && (
        <blockquote className="profile-quote">
          <p>{woman.quote}</p>
          <cite>— {woman.quoteSource}</cite>
        </blockquote>
      )}

      {/* ── Body: story + legacy ── */}
      <div className="profile-body">
        <section className="profile-story">
          <h3 className="section-heading">Her Story</h3>
          {woman.paragraphs.map((para, i) => (
            <p key={i} className="story-para">{para}</p>
          ))}
        </section>

        <aside className="profile-legacy">
          <h3 className="section-heading">Legacy</h3>
          <ul className="legacy-list">
            {woman.legacy.map((item, i) => (
              <li key={i} className="legacy-item">
                <span className="legacy-dot" style={{ background: woman.accent }} />
                {item}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </article>
  )
}
