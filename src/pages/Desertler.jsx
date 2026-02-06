import React from 'react'
import Footer from '../components/Footer'
import Desertmenu from '../Desertler/Desertmenu'

function Desertler() {
  return (
    <div className='desert-page' >
       <h3 className="desert-title">Desertlər</h3>
      <Desertmenu/>
      <Footer/>
    </div>
  )
}

export default Desertler