// TabNav.jsx
//
// Strategy: the tab indicator is a colored underline that belongs to the woman,
// not a generic highlight. Each tab's active color comes from her data object.
// This makes the navigation itself feel like part of the portrait.

export default function TabNav({ women, activeIndex, onSelect }) {
  return (
    <nav className="tab-nav">
      {women.map((woman, i) => (
        <button
          key={woman.id}
          className={`tab-btn ${i === activeIndex ? 'active' : ''}`}
          onClick={() => onSelect(i)}
          style={i === activeIndex ? { '--tab-color': woman.accent } : {}}
        >
          <span className="tab-category">{woman.category}</span>
          <span className="tab-name">{woman.name.split(' ')[0]}</span>
          {i === activeIndex && (
            <span className="tab-indicator" style={{ background: woman.accent }} />
          )}
        </button>
      ))}
    </nav>
  )
}
