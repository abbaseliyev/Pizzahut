import { CardFooter } from "react-bootstrap";
import { useCart } from "../../cart/CartContext";
import "./Sebet.css"

function Sebet() {
  const { cart, increaseQty, decreaseQty } = useCart();
  if (cart.length === 0) {
    return (
      <div className="sebetyazi">
        <h4>Heç bir məhsul əlavə etmədiniz!</h4>
      </div>
      );  
  }
  return (
    <div className="sebetyazi">
      <h1 style={{ fontWeight: "700", fontSize: "46px" }}>
        Sebet
      </h1>

      {cart.map((item) => (
        <div key={item.id} className="sebet-item" >
          <img src={item.img} alt={item.title} style={{ width: "10%" }} />
          <h4>{item.title}</h4>

          <div className="qty-control">
            <button onClick={() => decreaseQty(item.id)}>−</button>
            <span >{item.quantity}</span>
            <button onClick={() => increaseQty(item.id)}>+</button>
          </div>          <br />
          <p>Cəm: {item.price * item.quantity} ₼</p>
        </div>
      ))}
    </div>
  );
}

export default Sebet;
