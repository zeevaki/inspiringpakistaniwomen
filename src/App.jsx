// App.jsx
//
// Strategy: App owns exactly one piece of state — which tab is active.
// Everything else flows down as props. This is "lifting state up" —
// the core React pattern for sharing state between sibling components.
//
// The key trick: <WomanProfile key={activeIndex} />
// When activeIndex changes, React sees a new key and completely remounts
// the component. The CSS @keyframes fadeIn fires fresh on every tab switch.
// No animation library. No useEffect. Just one prop.

import { useState } from 'react'
import { women } from './data/women'
import TabNav from './components/TabNav'
import WomanProfile from './components/WomanProfile'
import './App.css'

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = women[activeIndex]

  return (
    <div className="app" style={{ '--active-color': active.color, '--active-accent': active.accent }}>

      {/* ── Site header ── */}
      <header className="site-header">
        <p className="site-eyebrow">A Curated Tribute</p>
        <h1 className="site-title">Inspiring Pakistani Women</h1>
        <p className="site-subtitle">
          Four lives. Four forms of courage. One nation shaped by their refusal to be silent.
        </p>
      </header>

      {/* ── Tab navigation ── */}
      <TabNav
        women={women}
        activeIndex={activeIndex}
        onSelect={setActiveIndex}
      />

      {/* ── Profile panel ── */}
      {/* key={activeIndex} is the magic — forces full remount on every switch */}
      <WomanProfile key={activeIndex} woman={active} />

      {/* ── Footer ── */}
      <footer className="site-footer">
        <p>Built with depth and respect · A tribute to lives that changed Pakistan</p>
      </footer>

    </div>
  )
}
