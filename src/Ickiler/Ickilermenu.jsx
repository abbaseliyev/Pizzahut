import React, { useState, useEffect } from 'react';
import Ickilercard from './Ickilercard';
import axios from 'axios';

import latte from '../images/latte.png';
import cappuccino from '../images/Kappucino.png';
import qaracay from '../images/qara-cay.png';
import sprite from '../images/sprite.png';
import cola from '../images/Cola.png';
import fanta from '../images/Fanta.webp';
import bonaqua from '../images/bonaqua.webp';
import ayran from '../images/ayran.webp';

const imgMap = {
  latte,
  cappuccino,
  qaracay,
  sprite,
  cola,
  fanta,
  bonaqua,
  ayran
};

function Ickilermenu() {
  const [drinks, setDrinks] = useState([]);

  useEffect(() => {
    axios.get('/db.json') 
      .then(res => {
        const filtered = res.data.filter(item => item.type === 'ickiler');
        setDrinks(filtered);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div className='ickilerfoto'>
      {drinks.map(item => (
        <Ickilercard
          key={item.id}
          ickilerimg={imgMap[item.img]} 
          ickilertitle={item.title}
          ickilerprice={item.price}
        />
      ))}
    </div>
  );
}

export default Ickilermenu;
