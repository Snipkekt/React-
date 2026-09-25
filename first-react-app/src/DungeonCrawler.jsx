import './App.css'
import { useParams, Link, Routes, Route, useNavigate, Links } from 'react-router-dom'

function Inside() {
  const { Name } = useParams()
  const back = useNavigate()
  return (
    <>
      <h2>Exploring Chamber: {Name}</h2>
      <button onClick={() => back("/chamber")}>Go back</button>

    </>

  )
}
function Home() {
  return (

    <>
      <h2>⚔️ The Journey Begins</h2>
      <p>Are you brave enough to enter the darkness?</p>
      <Link className='btn' to="/chamber">Enter the Dungeon Gate</Link>
    </>
  )
}

function Entrance() {
  const back = useNavigate()
  return (
    <>
      <h2>🏰 You Stand at the Dungeon Gate</h2>
      <Link className='btn' to="/chamber/Dragon-Lair">🐉 Dragon's Lair</Link>
      <Link className='btn' to="/chamber/Goblin-Mine">⛏️ Goblin Mine</Link>
      <Link className='btn' to="/chamber/Treasure-Vault">💰 Treasure Vault</Link>
      <button onClick={() => back("/")}>Go back</button>

    </>
  )
}

function DungeonCrawler() {
  return (
    <div className="card" style={{ maxWidth: '600px', margin: '2rem auto' }}>
      <h1 className="header">🏰 Dungeon Crawler Trial</h1>
      <p className="subtitle">Mastering Routes, Links, Params & Navigate</p>

      <Link className='btn' to="/">Home</Link>


      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/chamber" element={<Entrance />} />
        <Route path="/chamber/:Name" element={<Inside />} />

      </Routes>
    </div>

  )
}

export default DungeonCrawler
