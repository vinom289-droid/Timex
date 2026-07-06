import Fourthbg from '../assest/fourth.jpg'
import Watch3 from '../assest/watch3.jpg'
import customer from '../assest/customer-1.jpg'
import country from '../assest/countries-2.jpg'
import industry from '../assest/industry-exp.jpg'
function FourthSec() {
    return (
        <section className="Fourth">
            <div className='fourthsec'>
                <h2>Our Legacy of Excellence</h2>
                <p>
                    For decades, TIMEX has combined innovation, craftsmanship,
                    and timeless design to create watches that inspire confidence
                    and style. Our commitment to quality has made us a trusted
                    name among watch enthusiasts worldwide.
                </p>
                <img src={Fourthbg} className='Fourth' alt='Fourth' />
            </div>
            <div className='statistics'>
                <div className='stat-c'>
                    <img src={customer} alt="watch3" />
                    <h3>100K+</h3>
                    <p>Satisfied Customers</p>
                </div>
                <div className='stat-c'>
                    <img src={Watch3} alt="country" />
                    <h3>500+</h3>
                    <p>Watch Collections</p>
                </div>
                <div className='stat-c'>
                    <img src={country} alt="watch3" />
                    <h3>30+</h3>
                    <p>Countries Served</p>
                </div>
                <div className='stat-c'>
                    <img src={industry} alt="watch3" />
                    <h3>26 Years</h3>
                    <p>Industry Experience</p>
                </div>
            </div>
        </section>
    )
}
export default FourthSec