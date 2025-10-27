import Member from '../Member';
import memberData from '../data/memberData.json'
import '../css/leaders.css';

const Leaders = () => {

    return ( 
        <section className="leaders-section spad">
            <div className="container">
                <div className="section-title text-center">
                    <h2>Meet Our Leaders</h2>
                    <p>See the great minds behind the vision!</p>
                </div>
            </div>
            <div className="team-members clearfix">
               
                {/* Team member */}
                {
                    memberData.memberData.map((member,index) => {
                        return <Member image={member.image} name={member.name} position={member.position} description={member.description} id={member.id}/>
                    })
                }
               
            </div>
	    </section>
     );
}
 
export default Leaders;