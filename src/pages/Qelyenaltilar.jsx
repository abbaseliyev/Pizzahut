import React from "react";
import Footer from "../components/Footer";
import Qelyanmenu from "../Qelyanalti/Qelyanmenu";
import  "../Qelyanalti/Qelyan.css";

function Qelyenaltilar() {
  return (
    <div className="qelyan-page">
      <h3> Qelyanaltilar</h3>
      <Qelyanmenu />

      <Footer />
    </div>
  );
}

export default Qelyenaltilar;
