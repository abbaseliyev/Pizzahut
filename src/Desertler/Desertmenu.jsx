import React, { useState, useEffect } from 'react';
import Desertcard from './Desertcard';
import axios from 'axios';
import "./Desert.css";


import brauni from '../images/brauni.webp';

const imgMap = {
  brauni
};

function Desertmenu() {
  const [desserts, setDesserts] = useState([]);

  useEffect(() => {
    axios.get('/db.json') 
      .then(res => {
      
        const filtered = res.data.filter(item => item.type === 'desert');
        setDesserts(filtered);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="deseertfoto">
      {desserts.map(item => (
        <Desertcard
          key={item.id}
          desertimg={imgMap[item.img]}
          deserttitle={item.title}
          desertprice={item.price}
        />
      ))}
    </div>
  );
}

export default Desertmenu;
