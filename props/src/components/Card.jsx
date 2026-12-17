import React from 'react'

const Card = (props) => {

    console.log(props);
  return (
    <div>
      <div className="container">
              <img src={props.img} alt=""/>
              <h1>{props.user}, {props.age}</h1>
              <p>My name is Nihal Ughade. I am a Frontend Developer. I have been working in this field for 2 years. I have experience in React, JavaScript, HTML, CSS, and other frontend technologies.</p>
              
              <button>Contact Me</button>
              </div>
    </div>
  )
}

export default Card
