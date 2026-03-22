import { Carousel } from 'antd';
import slide3 from '../../assets/img/slide3.jpeg'

const slide1 = '/Buque.mp4'
const slide2 = '/video2.mp4'

function ControlledCarousel({ alertEffect }) {
    return (
        <Carousel dots={{ className: 'carousel-dots' }} effect="fade">
            <div>
                <div className="slide">
                    <div className="overlay col-12 p-0"></div>
                    <div className="absolute d-flex col-12 p-0 justify-content-center">
                        <div className="col-10 row justify-content-center p-0">
                            <div className="slide1Content col-12">
                                <div>
                                    <h3 className="text-center">Instrumental Dufour</h3>
                                    <p>Providing magnetic compass services and certificates since 1939.</p>
                                </div>
                                <a href="#about-us">Read about us</a>
                            </div>
                        </div>
                    </div>
                    <video src={slide1} muted loop autoPlay playsInline type="video/mp4"></video>
                </div>
            </div>
            <div>
                <div className="slide">
                    <div className="overlay2 col-12 p-0"></div>
                    <div className="absolute d-flex col-12 p-0 justify-content-center">
                        <div className="col-10 p-0">
                            <div className="slide2Content col-lg-8 col-12">
                                <h3>We are the first enterprise to introduce <span>remote adjustment service</span> for magnetic compass.</h3>
                                <p>Have your magnetic compass adjusted remotely. And get all necessaries certificates to be presented to any local or international authority.</p>
                                <a href="#services" id="firstAccordionBtn">Learn more</a>
                            </div>
                        </div>
                    </div>
                    <video src={slide2} muted loop autoPlay playsInline type="video/mp4"></video>
                </div>
            </div>
            <div>
                <div className="slide">
                    <div className="overlay2 col-12 p-0"></div>
                    <div className="absolute d-flex col-12 p-0 justify-content-center">
                        <div className="col-10 row justify-content-center p-0">
                            <div className="slide3Content col-lg-6 col-12">
                                <h3 className="text-center">All your certificates in one place.</h3>
                                <p>Create your ship profile and download all your magnetic compass certificates and documents whenever it is necessary.</p>
                                <a href='#' onClick={alertEffect}>Learn more</a>
                            </div>
                        </div>
                    </div>
                    <img src={slide3} alt="Captain using the platform" />
                </div>
            </div>
        </Carousel>
    );
}

export default ControlledCarousel;
