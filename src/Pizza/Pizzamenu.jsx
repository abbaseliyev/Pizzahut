import { useState, useEffect } from "react";
import Pizzacard from "./Pizzacard";
import axios from "axios";
import { useCart } from "../cart/CartContext";


function Pizzamenu() {
  const [pizzas, setPizzas] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    axios
      .get("/db.json")
      .then((res) => {
        const pizzaItems = res.data.filter((item) => item.type === "pizza");
        setPizzas(pizzaItems);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="pizzafoto">
      <h2>Pizzalar</h2>

      <div className="pizza-grid">
        {pizzas.map((pizza) => (
          <Pizzacard
            key={pizza.id}
            pizzaimg={pizza.img}
            pizzatitle={pizza.title}
            pizzaabout={pizza.about}
            pizzaprice={pizza.price}
            onAddToCart={() => {
              addToCart(pizza);
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default Pizzamenu;
  