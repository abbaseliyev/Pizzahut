import React from 'react'
import "./Footer.css"


function Footer() {
  return (
    <div className="footerobsi">
      <div className="footersol">

        <div className="footer-item">
          <i className="fa-solid fa-phone"></i>
          <h4>*4004</h4>
        </div>

        <div className="footer-item">
          <i className="fa-solid fa-envelope"></i>
          <h4>info@email.com</h4>
        </div>
        <div className="footer-item2">
        <h5> © 2026 Pizza Hut. All rights reserved </h5>  

        </div>
      </div>

      <div className="footerorta">
        <ul>
          <li> Məhsullar</li>
          <li>Haqqımızda</li>
          <li>Əlaqə</li>
           </ul> 
           <ul>
            <li>Karyera</li>
            <li>Gizlilik Siyasəti</li>
            <li>İstifadəçi şərtləri</li>
           </ul>
      </div>
      <div className="footersag">
        <ul>   <i class="fa-brands fa-facebook-f"></i>
      <i class="fa-brands fa-instagram"></i>
      <i class="fa-brands fa-linkedin-in"></i></ul>
      </div>
      <div className="footerson">

      <ul>
          
         <i ><a className='lang' href="">AZ</a></i> 
         <i ><a className='lang' href="">En</a></i> 
         <i ><a className='lang' href="">Ru</a></i> 
        

        </ul>
        <h5>Website by Safaroff Agency</h5>
      </div>
    </div>
  )
}
export default Footer
