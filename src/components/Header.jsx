import { NavLink } from "react-router-dom";

function Header() {
  const activeStyle = ({ isActive }) => ({
    fontWeight:isActive ? 700 : 400,
    color:isActive ? 'salmon' : 'block',
    textDecoration: 'none',
  })
  return (
    <>
      <header style={{display: 'flex', alignItems: 'center', gap: '40px'}}>
        <h1>Misson Blog</h1>
        <nav>
          <ul style={{display: 'flex', gap: '20px', listStyle:'none'}}>
            <li>
              <NavLink to="/" style={activeStyle}>Home</NavLink>
            </li>
            <li>
              <NavLink to="/posts" style={activeStyle}>Posts</NavLink>
            </li>
            <li>
              <NavLink to="/write" style={activeStyle}>Write</NavLink>
            </li>
          </ul>
        </nav >
     </header >
    </>
  )
}

export default Header