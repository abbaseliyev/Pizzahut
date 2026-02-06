import React, { useState, useEffect } from "react";
import Souscard from "./Souscard";
import "./Sous.css";

import axios from "axios";

import sousimg from "../images/sarimsaqli.webp";
import pendrliimg from "../images/pendrli.webp";
import ketchupimg from "../images/ketchup.webp";
import bbqimg from "../images/bbq.webp";

const imgMap = {
  sousimg,
  pendrliimg,
  ketchupimg,
  bbqimg,
};

function Sousmenu() {
  const [sousItems, setSousItems] = useState([]);

  useEffect(() => {
    axios
      .get("/db.json")
      .then((res) => {
        const filtered = res.data.filter((item) => item.type === "sous");
        setSousItems(filtered);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="sousfoto">
      {sousItems.map((item) => (
        <Souscard
          key={item.id}
          sousimg={imgMap[item.img]}
          soustitle={item.title}
          sousprice={item.price}
        />
      ))}
    </div>
  );
}

export default Sousmenu;
