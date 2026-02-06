import React from 'react'

function Desertcard({desertimg,deserttitle,desertprice}) {
  return (
    <div className='desertfood'>
        <div className="desertimg">
            <img src={desertimg} alt="" />
        </div>
        <h3>{deserttitle}</h3>
        <p>{desertprice}</p>
    </div>
  )
}

export default Desertcard