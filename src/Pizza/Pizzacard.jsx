import React from "react";

function Pizzacard({ pizzaimg, pizzatitle, pizzaabout, pizzaprice, onAddToCart}) {
  return (
    <div className="pizzafood">
      <div className="pizzaimg">
        <img src={pizzaimg} 
         alt={pizzatitle} />
      </div>
      <h3>{pizzatitle}</h3>
      <h4>{pizzaabout}</h4>
      <p>{pizzaprice}</p>

        <button onClick={onAddToCart}>
        Add to cart
      </button>
    </div>
  );
}

export default Pizzacard;


