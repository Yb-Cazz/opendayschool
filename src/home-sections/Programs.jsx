import programs from '../data/programs.json';
import ProgramData from '../ProgramData';
import '../css/program.css';

const Programs = () => {
    return ( 
        <section className="programs-section spad gradient-bg">
            <div className="container text-white">
                <div className="section-title text-center">
                    <h2>Our programs</h2>
                    <p>Embark on a journey of discovery and growth at Open Day Academy. From Creche to Primary, our programs are crafted to nurture curiosity, creativity, and a love for learning in every child. Rooted in safety, personalized attention, and holistic development, we inspire confidence, compassion, and resilience, shaping tomorrow's leaders with integrity and purpose. Join us in cultivating a brighter future, where every child's potential is celebrated and empowered.</p>
                </div>
                <div className="row">

                    {/* program  */}

                    {
                        programs.programs.map((program,index) => {
                            return <ProgramData name={program.name} short={program.short} key={program.id} />
                        })
                    }

                </div>
            </div>
	    </section>
     );
}
 
export default Programs;