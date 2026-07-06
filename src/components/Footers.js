import logo from '../assest/logo.png'
function Footer() {
    return (
        <footer className="footer">
            <div className='logof'>
                <img src={logo} className='logof' alt='logo' />
                <h4>Timex</h4>
            </div>
            <div className="footer-container">
                <h6>Since 2000</h6>
                <p>
                    Precision, elegance, and craftsmanship.
                    Discover luxury watches designed for every occasion.
                </p>
            </div>
            <div className="footer-section">
                <div className="f-section">
                    <h5>Timex Collections</h5>
                    <ul>
                        <li><a href="content">Air - King</a></li>
                        <li><a href="content">Cosmograph Daytona</a></li>
                        <li><a href="content">Datejust</a></li>
                        <li><a href="content">Explorer</a></li>
                        <li><a href="content">Oyster Perpetual</a></li>
                        <li><a href="content">Land - Dweller</a></li>
                        <li><a href="content">Deepsea</a></li>
                    </ul>
                </div>
                <div className="f-section">
                    <h5>Customer Support</h5>
                    <ul>
                        <li><a href="content">FAQ</a></li>
                        <li><a href="content">Warranty</a></li>
                        <li><a href="content">Returns</a></li>
                        <li><a href="content">Shipping</a></li>
                        <li><a href="content">Servicing your Timex</a></li>
                        <li><a href="content">Store location</a></li>
                        <li><a href="content">Service Center</a></li>
                    </ul>
                </div>
                <div className="f-section">
                    <h5>Official Platforms</h5>
                    <ul>
                        <li>
                            <a href="instagram">
                                <i class="bi bi-instagram"></i> Instagram
                            </a>
                        </li>

                        <li>
                            <a href="facebook">
                                <i class="bi bi-facebook"></i> Facebook
                            </a>
                        </li>

                        <li>
                            <a href="youtube">
                                <i class="bi bi-youtube"></i> YouTube
                            </a>
                        </li>

                        <li>
                            <a href="threads">
                                <i class="bi bi-threads"></i> Threads
                            </a>
                        </li>

                        <li>
                            <a href="pinterest">
                                <i class="bi bi-pinterest"></i> Pinterest
                            </a>
                        </li>

                        <li>
                            <a href="twitter">
                                <i class="bi bi-twitter-x"></i> X
                            </a>
                        </li>
                    </ul>
                </div>
                <div className="f-section">
                    <h5>Contact Us</h5>
                    <ul>
                        <li><a href="content">Email: timex@timeless.com</a></li>
                        <li><a href="content">Phone: +91 98765 43210</a></li>
                    </ul>
                </div>
            </div>
            <div class="footer-bottom">
                <p>© 2026 Timex Watches. All Rights Reserved.</p>
                <p>Terms of use - Privacy notice - Cookies</p>
            </div>
        </footer>
    )
}
export default Footer
