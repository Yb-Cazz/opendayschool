import { Link } from 'react-router-dom';
import logo from '../asset/ODA_logo-removebg-preview.png'
import '../css/about.css';

const About = () => {
    return ( 
        <section className="about-section spad">
            <div className="container">
                <div className="row">
                    <div className="col-lg-6 offset-lg-6 about-text">
                        <h2>Why Open Day Academy?</h2>
                        <h5> Open Day Academy is a technologically driven institution with state of the art facilities to enable students have sound educational foundation.</h5>
                        <p>The school is guided by the principles of instilling discipline and upholding good morals in order to raise focused and purposeful students.</p>
                        <Link to={"/admission"} className="site-btn sb-gradients sbg-line mt-5">Get Started</Link>
                    </div>
                </div>
                <div className="about-img">
                    <img src={logo} alt="" />
                </div>
            </div>
	    </section>
     );
}
 
export default About;