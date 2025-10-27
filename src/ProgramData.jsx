import { Link } from "react-router-dom";

const ProgramData = (prop) => {
    return ( 
        <div className="col-md-6 col-lg-4 program" key={prop.id}>
            {/* <i className="fa-solid fa-baby"></i> */}
            <div className="program-content">
                <h4>{prop.name}</h4>
                <p>{prop.short} </p>
                <Link to={""} className="readmore">Readmore</Link>
            </div>
        </div>
     );
}
 
export default ProgramData;