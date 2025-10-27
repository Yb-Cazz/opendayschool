import { useLocation } from "react-router-dom";
import '../css/pageinfo.css'

const PageInfo = () => {
    const dir = useLocation()
    console.log(dir)

    let page = '';
    let path = '';

    if(dir.pathname === '/admission'){
        page = 'Admission';
        path = 'Admission';
    } else
    if(dir.pathname === '/aboutpage'){
        page = 'About Us';
        path = 'About';
    } else
    if(dir.pathname === '/contact'){
        page = 'Contact Us';
        path = 'Contact';
    }else
    if(dir.pathname === '/leaderspage'){
        page = 'Our Leaders';
        path = 'leaderspage';
    }
    return ( 
        <section className="page-info-section">
            <div className="container">
                <h2> {page} </h2>
                <div className="site-beradcamb">
                    <a href="">Home</a>
                    <span><i className="fa fa-angle-right"></i> {path} </span>
                </div>
            </div>
	    </section>
     );
}
 
export default PageInfo;