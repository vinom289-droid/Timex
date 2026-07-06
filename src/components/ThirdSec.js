import background2 from '../assest/background2.jpg'
import watchShow from '../assest/watch show.jpg'
import watchService from '../assest/watch service.jpg'
import stainless from '../assest/stainless steel.jpg'
function ThirdSec() {
    return (
        <section className='thirdSec'>
            
            <div className="third">
                <h2 id='f'>Our Promises</h2>
                <img src={background2} className='bg' alt='bg' />
            </div>
            <div className='feature-section'>
                <div className='feature'>
                    <img src={watchShow} className='' alt='watchshow' />
                    <h4>100% Authentic Timepieces</h4>
                    <button className='f-btn'>More details</button>
                </div>
                <div className='feature'>
                    <img src={watchService} className='' alt='watchservice' />
                    <h4>24/7 Service Support</h4>
                    <button className='f-btn'>More details</button>
                </div>
                <div className='feature'>
                    <img src={stainless} className='' alt='bg' />
                    <h4>Premium Stainless Steel Body</h4>
                    <button className='f-btn'>More details</button>
                </div>
            </div>
        </section>
    )
}
export default ThirdSec