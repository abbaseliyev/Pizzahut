import React from "react";
import "./Navbar.css";
import { NavLink } from "react-router-dom";
import Navlogo from "../images/hut.jpg";
import { useCart } from "../cart/CartContext";

function Navbar() {
  const { totalCount } = useCart();
  return (
    <div>
      <nav>
        <div className="sekkil">
          <NavLink to="/Home">
            {" "}
            {<img src={Navlogo} alt="Pizza Hut" />}{" "}
          </NavLink>{" "}
        </div>
        <div className="sekkil2">
          <ul className="orta">
            <NavLink to="/Home">Home</NavLink>
            <NavLink to="/Pizzalar">Pizzalar</NavLink>
            <NavLink to="/Qelyenaltilar">Qelyenaltilar</NavLink>
            <NavLink to="/Souslar">Souslar</NavLink>
            <NavLink to="/Ickiler">Ickiler</NavLink>
            <NavLink to="/Desertler">Desertler</NavLink>
          </ul>{" "}
        </div>
        <ul className="sag">
          <li>
            {/* <NavLink to=""> */}
            <div className="sagi">
              <i className="fa-solid fa-phone"></i>{" "}
              <NavLink to="/Sebet">
                <span style={{ position: "relative", display: "inline-block" }}>
                  <i className="fa-solid fa-basket-shopping"></i>
                  {totalCount > 0 && (
                    <span
                      style={{
                        position: "absolute",
                        top: -8,
                        right: -10,
                        background: "red",
                        color: "white",
                        borderRadius: 999,
                        padding: "2px 6px",
                        fontSize: 12,
                        lineHeight: "12px",
                      }}
                    >
                      {totalCount}
                    </span>
                  )}
                </span>
              </NavLink>
            </div>
            {/* </NavLink> */}
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Navbar;
