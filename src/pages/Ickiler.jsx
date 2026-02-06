import React from 'react'
import Ickilermenu from '../Ickiler/Ickilermenu'
import "../Ickiler/Ickiler.css";
import Footer from '../components/Footer';


function Ickiler() {
  return (
    <div className='ickiler-page'>
      <h3 className='desert-title'>Ickiler</h3>
      <Ickilermenu/>
      <Footer/>
    </div>
  )
}

export default Ickiler