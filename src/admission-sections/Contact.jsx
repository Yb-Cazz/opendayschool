import { FaMapLocationDot } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { PiPhoneFill } from "react-icons/pi";

const Contact = () => {
    return ( 
        <section className="contact-section spad">
            <div className="container">
                <div className="section-title text-center">
                    <h2>Contact Information</h2>
                    <p>For enquiries, send us a message on any of the following platforms below.</p>
                </div>
                <div className="row">
                    <div className="col-md-4 contact">
                        <div className="contact-step">
                            <figure className="contact-icon">
                                <i> <FaMapLocationDot /> </i>
                            </figure>
                            <h4>Location</h4>
                            <p>knowledge is a virtue.</p>
                        </div>
                    </div>
                    <div className="col-md-4 contact">
                        <div className="contact-step">
                            <figure className="contact-icon">
                                <i> <MdEmail /> </i>
                            </figure>
                            <h4>Email Address</h4>
                            <p>To instill discipline and uphold good morals among students.</p>
                        </div>
                    </div>
                    <div className="col-md-4 contact">
                        <div className="contact-step">
                            <figure className="contact-icon">
                                <i> <PiPhoneFill /> </i>
                            </figure>
                            <h4>Call us</h4>
                            <p>To be a leading cital of learning for the treasured Child.</p>
                        </div>
                    </div>
                </div>
            </div>
	    </section>
     );
}
 
export default Contact;