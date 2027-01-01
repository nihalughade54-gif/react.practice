import React from 'react'

const Card = (props) => {


console.log(props.name);

  return (
    
  <div className="card">
      
      <div> 
         <div className="top">
          <img src="https://static.vecteezy.com/system/resources/thumbnails/019/766/223/small_2x/amazon-logo-amazon-icon-transparent-free-png.png" alt="" />
          <button>save</button>
        </div>
        <div className="center">
             <h3>{props.name}<span>2 days ago</span></h3>
             <h2>{props.post}</h2>
          <div className='tag'>
          <h4>part-time</h4>
          <h4>Senior Level</h4>
          </div>
        </div>
        </div>
        <div className="bottom">
            <div>
                 <h3>$80/hour</h3>
                 <p>Mumbai, India</p>
            </div>
            
            <button>Apply Now</button>
        </div>
      </div>
   
    
  )
}


export default Card

