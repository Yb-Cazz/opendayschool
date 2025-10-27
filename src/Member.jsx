import './css/leaders.css';
import { Link, useLocation } from "react-router-dom";

const Member = (prop) => {
    // let path = useLocation()
    // console.log(path.pathname)
    return ( 
        <div className="member" key={prop.id}>
            <div className="member-text">
                <div className="member-img set-bg">
                    <img src={prop.image} alt="" />                    
                </div>
                <h2> {prop.name} </h2>
                <span> {prop.position} </span>
            </div>
            <div className="member-social">
                <Link to={'./leaderspage'} className="site-btn sb-gradients">
                    View more
                </Link>  
                
            </div>
            <div className="member-info">
                <div className="member-img mf set-bg">
                    <img src={prop.image} alt="" />
                </div>
                <div className="member-meta">
                    <h2> {prop.name} </h2>
                    <span> {prop.position} </span>
                </div>
                <p> {prop.description} </p>
            </div>
        </div>
     );
}
 
export default Member;