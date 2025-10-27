import poster from '../asset/poster.jpg';
import '../css/fact.css'

const Fact = () => {
    return ( 
        <section className="fact-section gradient-bg">
            <div className="container">
                <div className="row">
                    <img src={poster} alt="poster" />
                </div>
            </div>
	    </section>
     );
}
 
export default Fact;