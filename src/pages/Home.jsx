import About from "../home-sections/About";
import Admission from "../home-sections/Admission";
import Fact from "../home-sections/Fact";
import Hero from "../home-sections/Hero";
import Leaders from "../home-sections/Leaders";
import Values from "../home-sections/Values";
import Programs from "../home-sections/Programs";


const Home = () => {
    return ( 
        <>
            <Hero />
            {/* <Fact /> */}
            <About />
            <Programs />
            <Values />
            <Admission />
            <Leaders />
        </>
     );
}
 
export default Home;