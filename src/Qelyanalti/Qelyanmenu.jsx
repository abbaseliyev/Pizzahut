import React, { useState, useEffect } from 'react';
import Qelyancard from './Qelyancard';
import axios from 'axios';


import kartoffriimg from "../images/kartoffri.webp";
import nagetsler from "../images/nagetsler.webp";
import hutdogsimg from "../images/hutdogs.webp";
import toyuqqanadlari from "../images/toyuqqanadlari.png";
import hutroll from "../images/hutroll.webp";

const imgMap = {
  kartoffriimg,
  nagetsler,
  hutdogsimg,
  toyuqqanadlari,
  hutroll
};

function Qelyanmenu() {
  const [qelyanItems, setQelyanItems] = useState([]);

  useEffect(() => {
    axios.get("/db.json")
      .then(res => {
        const filtered = res.data.filter(item => item.type === "qelyan");
        setQelyanItems(filtered);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div className='qelyanfoto'>
      {qelyanItems.map(item => (
        <Qelyancard
          key={item.id}
          qelyanimg={imgMap[item.img]}
          qelyantitle={item.title}
          qelyanprice={item.price}
        />
      ))}
    </div>
  );
}

export default Qelyanmenu;
