import Course from "./Course";
import aws from './assets/AWS.png';
import docker from './assets/Docker.png'
function CourseList()
{

   const  courses=[
        {
            id : 1,
            name:"AWS",
            price : 499,
            para : "This aws course was developed by nexora agency",
            image: aws,

        },

         {
            id : 2,
            name:"Docker",
            price : 899,
            para : "This docker course was developed by nexora agency",
            image: docker,

        }
    ]
    const vfmcourse = courses.filter((courr)=> courr.price > 700)
 const CList =courses.map ((cour)=><Course key={cour.id} name={cour.name} price={cour.price} para = {cour.para} image={cour.image} />)
    
  

    return(
        <>
            {CList}

        </>
    );
}
export default CourseList