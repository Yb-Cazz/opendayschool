import './css/footer.css';
import logo from './asset/ODA_logo-removebg-preview.png';
import { RxTriangleRight } from "react-icons/rx";
import { Link } from 'react-router-dom';

const Footer = () => {
    return ( 
        <footer className="footer-section">
            <div className="container">
                <div className="row spad">
                    <div className="col-md-6 col-lg-3 footer-widget">
                        <img src={logo} class="mb-4 footer-logo" alt="" />
                        <p>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia dese mollit anim id est laborum.</p>
                        <span>
                             {/* Link back to Colorlib can't be removed. Template is licensed under CC BY 3.0. */}
                            Copyright &copy; <span>{new Date().getFullYear()}</span> All rights reserved | This template is made with <i className="fa fa-heart-o" aria-hidden="true"></i> by <a href="https://colorlib.com" target="_blank">Colorlib</a>
                           {/* Link back to Colorlib can't be removed. Template is licensed under CC BY 3.0.  */}
                        </span>
                    </div>
                    <div className="col-md-6 col-lg-2 offset-lg-1 footer-widget">
                        <h5 className="widget-title">Useful links</h5>
                        <ul>
                            <li><Link to={'/leaderspage'}>
                                    <i><RxTriangleRight /></i>
                                    Our Leaders
                                </Link>
                            </li>
                            <li><Link to="#">
                                    <i><RxTriangleRight /></i>
                                    Our Programs
                                </Link>
                            </li>
                            
                        </ul>
                    </div>
                    <div className="col-md-6 col-lg-2 offset-lg-1 footer-widget">
                        <h5 className="widget-title">Quick Links</h5>
                        <ul>
                            <li><Link to={'/'}>
                                    <i><RxTriangleRight /></i>
                                    Home
                                </Link>
                            </li>
                            <li><Link to={'/admission'}>
                                    <i><RxTriangleRight /></i>
                                    Admission
                                </Link>
                            </li>
                            <li><Link to={'/aboutpage'}>
                                    <i><RxTriangleRight /></i>
                                    About
                                </Link>
                            </li>
                            <li><Link to={'/contact'}>
                                    <i><RxTriangleRight /></i>
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>
                    {/* <div className="col-md-6 col-lg-3 footer-widget pl-lg-5 pl-3">
                        <h5 className="widget-title">Follow Us</h5>
                        <div className="social">
                            <a href="" className="facebook"><i className="fa fa-facebook"></i></a>
                            <a href="" className="google"><i className="fa fa-google-plus"></i></a>
                            <a href="" className="instagram"><i className="fa fa-instagram"></i></a>
                            <a href="" className="twitter"><i className="fa fa-twitter"></i></a>
                        </div>
                    </div> */}
                </div>
                <div className="footer-bottom">
                    <div className="row">
                        <div className="col-lg-4 store-links text-center text-lg-left pb-3 pb-lg-0">
                            <a href=""><img src="img/appstore.png" alt="" className="mr-2" /></a>
                            <a href=""><img src="img/playstore.png" alt="" /></a>
                        </div>
                        <div className="col-lg-8 text-center text-lg-right">
                            <ul className="footer-nav">
                                <li><a href="">DPA</a></li>
                                <li><a href="">Terms of Use</a></li>
                                <li><a href="">Privacy Policy </a></li>
                                <li><a href="">support@company.com</a></li>
                                <li><a href="">(123) 456-7890</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
	    </footer>

     );
}
 
export default Footer;