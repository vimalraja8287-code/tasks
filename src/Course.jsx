import AWS from './assets/AWS.png'
import { useState } from 'react'


function Course(Props)
{
    const [purchased, setppurchased ] = useState(false);

    function clickbtn()
    {
        
         console.log( Props.name, "Purchase Done");
         setppurchased(!purchased)
         console.log(purchased);
         
    }
    return(
            
          Props.name &&  <div className="card">
                <img src={Props.image} className='img'/>
                <h1>{Props.name}</h1>
                <h3>{Props.price}</h3>
                <p>{Props.para}</p>
                <button className='btn'onClick={()=> clickbtn()} disabled={purchased} >Buy Courses </button>
                <p>{purchased ?  "Purchased ✅" : ""}</p>

            </div>
    );


}



export default Course
