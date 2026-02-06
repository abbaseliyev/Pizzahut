import React from "react";


function Qelyancard({ qelyanimg, qelyantitle, qelyanprice}) {
  return (
    <div className="qelyanfood">
      <div className="qelyanimg">
        <img src={qelyanimg} alt="" />
      </div>
      <h3>{qelyantitle} </h3>
      <p>{qelyanprice} </p>
      
    </div>
  );
}

export default Qelyancard;
