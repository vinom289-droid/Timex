import background from '../assest/background.jpg'
import image1 from '../assest/image1.jpg'
import image2 from '../assest/image2.jpg'
import image3 from '../assest/image3.jpg'

function SecondSec() {
    return (
        <section className="SecondSec">
            <img src={background} className='bg' alt='bg' />
            <div className='my-carousel'>
                <div id="demo" className="carousel slide" data-bs-ride="carousel">

                    
                    <div className="carousel-indicators">
                        <button type="button" data-bs-target="#demo" data-bs-slide-to="0" className="active"></button>
                        <button type="button" data-bs-target="#demo" data-bs-slide-to="1"></button>
                        <button type="button" data-bs-target="#demo" data-bs-slide-to="2"></button>
                    </div>

                    
                    <div className="carousel-inner">
                        <div className="carousel-item active">
                            <img src={image1} alt="image1" className="d-block w-100"/>
                        </div>
                        <div className="carousel-item">
                            <img src={image2} alt="image2" className="d-block w-100"/>
                        </div>
                        <div className="carousel-item">
                            <img src={image3} alt="image3" className="d-block w-100"/>
                        </div>
                    </div>

                   
                    <button className="carousel-control-prev" type="button" data-bs-target="#demo" data-bs-slide="prev">
                        <span className="carousel-control-prev-icon"></span>
                    </button>
                    <button className="carousel-control-next" type="button" data-bs-target="#demo" data-bs-slide="next">
                        <span className="carousel-control-next-icon"></span>
                    </button>
                </div>
            </div>
            <div id='discover'>
                <button className='dis' type='button'>Discover more</button>
            </div>
        </section>
    )
}
export default SecondSec