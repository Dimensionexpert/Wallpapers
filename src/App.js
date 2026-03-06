import { useState, useEffect } from 'react'
import './App.css'

function App() {
    const [wallpapers, setWallpapers] = useState([])
    const [selected, setSelected] = useState(null)
    const [applied, setApplied] = useState(null)

    useEffect(() => {
        fetch('http://127.0.0.1:5000/wallpapers')
            .then(res => res.json())
            .then(data => setWallpapers(data))
    }, [])

    function applyWallpaper() {
        fetch('http://127.0.0.1:5000/apply', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: selected })
        }).then(() => setApplied(selected))
    }

    return (
        <div className="app">
            <header className="header">
                <span className="header-label">WALLS</span>
                {applied && <span className="applied-tag">● {applied}</span>}
            </header>

            <div className="grid">
                {wallpapers.map(img => (
                    <div
                        key={img}
                        className={`card ${selected === img ? 'selected' : ''}`}
                        onClick={() => setSelected(img)}
                    >
                        <img src={`http://127.0.0.1:5000/wallpapers/${img}`} alt={img} />
                        <div className="card-name">{img.replace(/\.[^.]+$/, '')}</div>
                        {selected === img && <div className="selected-indicator">✓</div>}
                    </div>
                ))}
            </div>

            {selected && (
                <button className="apply-btn" onClick={applyWallpaper}>
                    Apply
                </button>
            )}
        </div>
    )
}

export default App