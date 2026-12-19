import { NavLink } from 'react-router-dom'

export default function Navbar() {
  console.log('Navbar rendered')

  return (
    <header style={{ borderBottom: '1px solid #ddd', padding: '12px 24px', marginBottom: '20px' }}>
      <nav style={{ display: 'flex', gap: '16px', alignItems: 'center', maxWidth: '900px', margin: '0 auto' }}>
        <strong style={{ marginRight: 'auto' }}>LAB02 React</strong>
        <NavLink to="/" style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}>
          Home
        </NavLink>
        <NavLink to="/items" style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}>
          Items
        </NavLink>
        <NavLink to="/about" style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}>
          About
        </NavLink>
      </nav>
    </header>
  )
}