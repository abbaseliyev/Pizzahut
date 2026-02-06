import React from 'react'

function Ickilercard({ickilerimg,ickilertitle,ickilerprice}) {
  return (
    <div className="ickifood">
        <div className="ickiimg">
        <img src={ickilerimg} alt="" /></div>
   
    <h3>{ickilertitle}</h3>
    <p>{ickilerprice}</p></div>
  )
}
 
export default Ickilercard