import React from 'react'

function Souscard( {sousimg, soustitle, sousprice} ) {
  return (
    <div className="sousfood">
      <div className="sousimg">
        <img src={sousimg} alt="" />
      </div>
      <h3>{soustitle} </h3>
      <p>{sousprice} </p>
    </div>
  )
}

export default Souscard    