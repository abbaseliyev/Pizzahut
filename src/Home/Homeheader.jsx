import React from 'react'
import "./Home.css";
import sek1 from "../images/sek1.webp";


function Homeheader() {
  return (
    <div className='home-header'>
         <h1 className="furset-font">Fürsətdən Yararlan!</h1>
      <h1 className="furset-font">Yalniz Fevral Ayinin 25-ə kimi !!!</h1>
    <header>
      <img src={sek1} alt="" className='sek' />
    </header>
    



    </div>
  )
}

export default Homeheader