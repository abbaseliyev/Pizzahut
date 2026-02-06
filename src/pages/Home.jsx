import React from 'react'
import Homeheader from '../Home/Homeheader'
import Footer from "../components/Footer"
import Pizzamenu from '../Pizza/Pizzamenu'
import Qelyanmenu from '../Qelyanalti/Qelyanmenu'
import Sousmenu from '../Sous/Sousmenu'
import Ickilermenu from '../Ickiler/Ickilermenu'
import Desertler from './Desertler'

function Home() {
  return (
    <div className='Homecard'> 
     <Homeheader/>
     <Pizzamenu/>
     <Qelyanmenu/>
     {/* <Sousmenu/> */}
     <Ickilermenu/>
     {/* <Desertler/> */}
     <Footer/>
    </div>
  )
}

export default Home