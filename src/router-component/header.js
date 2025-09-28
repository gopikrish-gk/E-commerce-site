import { Link } from "react-router-dom";
function Header() {
  return (
    <>
      <header class="header">
        <h1 class="logo">GkShop</h1>
        <div class="user-links">
          <a href="#"><Link to='/login'>Login</Link> </a>
          <a href="#"><Link to='/register'>Register</Link></a>
        </div>
      </header>
    </>
  )
}
export default Header;