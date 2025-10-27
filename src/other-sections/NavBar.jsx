import { Link } from "react-router-dom";

const NavBar = () => {
    return ( 
        <nav className="nav-main-menu">
            <ul className="nav-menu-list">
                <li><Link to={"/"}>Home</Link></li>
                <li><Link to={"/admission"}>Admission</Link></li>
                <li><Link to={"/aboutpage"}>About</Link></li>
                <li><Link to={"/contact"}>Contact</Link></li>
            </ul>
		</nav>
     );
}
 
export default NavBar;