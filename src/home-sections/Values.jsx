import { FaRegCompass } from "react-icons/fa";
import { FaRegHandRock } from "react-icons/fa";
import { TfiTarget } from "react-icons/tfi";
import '../css/values.css'

const Values = () => {
    return ( 
        <section className="values-section spad">
            <div className="container">
                <div className="section-title text-center">
                    <h2>Our Values</h2>
                    <p>Our School is built upon strong values which are summarized in our Motto, Mission and Vision statement</p>
                </div>
                <div className="row">
                    <div className="col-md-4 values">
                        <div className="value-step">
                            <figure className="value-icon">
                                <i> {<FaRegHandRock />} </i>
                            </figure>
                            <h4>Our Motto</h4>
                            <p>knowledge is a virtue.</p>
                        </div>
                    </div>
                    <div className="col-md-4 values">
                        <div className="value-step">
                            <figure className="value-icon">
                                <i> {<FaRegCompass />} </i>
                            </figure>
                            <h4>Our Mission</h4>
                            <p>To instill discipline and uphold good morals among students.</p>
                        </div>
                    </div>
                    <div className="col-md-4 values">
                        <div className="value-step">
                            <figure className="value-icon">
                                <i> {<TfiTarget />} </i>
                            </figure>
                            <h4>Our Vision</h4>
                            <p>To be a leading cital of learning for the treasured Child.</p>
                        </div>
                    </div>
                </div>
            </div>
	    </section>
     );
}
 
export default Values;