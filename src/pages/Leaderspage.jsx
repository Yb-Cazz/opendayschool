import memberData from '../data/memberData.json';
import MembersCard from '../other-sections/MembersCard';
import PageInfo from '../other-sections/PageInfo';
import '../css/leaderspage.css'


const LeadersPage = () => {
    return ( 
        <>
            <PageInfo />
            {
                memberData.memberData.map((member,index) => {
                    return <MembersCard image={member.image} name={member.name} position={member.position} description={member.description} id={member.id}/>
                })
            }
        </>
     );
}
 
export default LeadersPage;