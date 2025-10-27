import  {Link}  from "react-router-dom";
import './css/header.css';
import logo from './asset/ODA_logo-removebg-preview.png';
import { FaBars } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { useState } from "react";
import NavBar from "./other-sections/NavBar";


const Header = () => {

	const[isNavOpen, setisNavOpen] = useState(false)
	const openNavBar = ()=>{
		setisNavOpen((prev)=> !prev)
	}


    return ( 
        <header className="header-section clearfix">
		<div className="container-fluid">

			<Link to={'/'} className="site-logo">
				<img src={logo}/>
				....Knowledge is virture
			</Link>
			
			{/* <a href="index.html" className="site-logo">
				<img src={logo}/>
				....Knowledge is virture
			</a> */}

			{/* <IoClose /> */}
			<div className="responsive-bar" onClick={openNavBar}><i> {isNavOpen ? <IoClose />: <FaBars />} </i></div>
			{/* <a href="" className="user"><i> <FaUser /> </i></a> */}
			<Link to={'/admission'} className="site-btn">
				Apply now
			</Link>
			{/* <a href="" className="site-btn">Apply now</a> */}
			<nav className="main-menu">
				<ul className="menu-list">
					<li><Link to={"/"}>Home</Link></li>
					<li><Link to={"/admission"}>Admission</Link></li>
					<li><Link to={"/aboutpage"}>About</Link></li>
					<li><Link to={"/contact"}>Contact</Link></li>
				</ul>
			</nav>

			{isNavOpen && <NavBar />}
		</div>
	</header>
     );
}
 
export default Header;