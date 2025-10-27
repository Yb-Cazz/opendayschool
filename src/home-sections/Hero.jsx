import { Link } from 'react-router-dom';
import '../css/hero.css'

const Hero = () => {
    return ( 
        <section className="hero-section">
            <div className="container">
                <div className="row">
                    <div className="col-md-6 hero-text">
                        <h2>Welcome to <br/> <span>Open Day Academy</span></h2>
                        <h4>Our Mission <br/>
                            To instill discipline and uphold good morals among students
                        </h4>
                        <form className="hero-subscribe-from">
                            <button className="site-btn sb-gradients">
                                <Link to={"/admission"}> Apply now </Link>
                                
                            </button>
                        </form>
                    </div>
                    {/* <div className="col-md-6">
                        <img src={laptop} className="laptop-image" alt="" />
                    </div> */}
                </div>
            </div>
	    </section>
     );
}
 
export default Hero;