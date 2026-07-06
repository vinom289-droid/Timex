import logo from '../assest/logo.png'
import search from '../assest/search.png'
function Header() {
    return (
        <header className="body">    
            <nav class="custom-navbar">
                    <div className="headers">
                        <img src={logo} className='logo' alt='logo'/>
                        <h1>TIMEX</h1>
                    </div>
                <div className="search-box">
                    <input type="text" id="search" placeholder="Search Your Accessories "/>
                    <button type="submit" id="go"><img src={search} className='search-logo' alt='search' /></button>
                </div>
                <ul className="nav-links">
                    <li><a href="home">Home</a></li>
                    <li><a href="about">About</a></li>
                    <li><a href="ser">Services</a></li>
                    <li><a href="contact">Contact</a></li>
                </ul>
            </nav>
        </header>
    )
}

export default Header