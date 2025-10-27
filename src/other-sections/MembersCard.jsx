import '../css/leaderspage.css'

const MembersCard = (prop) => {
    return ( 
        <section className="leaderspage-section spad" key={prop.id}>
            <div className="container">
                <div className="row">
                    <div className="col-lg-6 offset-lg-6 leaderspage-text">
                        <h2>{prop.name}</h2>
                        <h5> {prop.position}</h5>
                        <p>{prop.description}</p>
                    </div>
                </div>
                <div className="leaderspage-img">
                    <img src={prop.image} alt="" />
                </div>
            </div>
	    </section>
     );
}
 
export default MembersCard;