import React, { use, useEffect, useState } from "react";
import Bottle from "../Bottle/Bottle";
import "./Bottles.css";
import { addToStordedCart, getCart, removeFromLS } from "../../utilities/localstorage";
import Cart from "../cart/cart";


const Bottles = ({ bottleResponse }) => {
  const bottles = use(bottleResponse);
  const [cart, setCart] = useState([]);
 
  useEffect( ()=>{
    const storedCartIds=getCart()
    const storedCart=[];
    for(const id of storedCartIds){
      const cartBottle=bottles.find(bottle =>bottle.id===id)
      if(cartBottle){
        storedCart.push(cartBottle)
      }
    }

    setCart(storedCart)

  }, [bottles])

  const handleAddCart = (bottle) => {
    const newCart = [...cart, bottle];
    setCart(newCart);

    addToStordedCart(bottle.id)
  };

  const handleRemoveCart =id =>{
    const remainingCart=cart.filter(bottle=>bottle.id !== id)
    setCart(remainingCart)
    removeFromLS(id)
  }

  return (
    <div>
        <h2>Bottles: {bottles.length}</h2>
        <p>Added to cart: {cart.length}</p>
        <Cart cart={cart} handleRemoveCart={handleRemoveCart}></Cart>

      <div className="card-container">
        {bottles.map((bottle) => (
          <Bottle
            key={bottle.id}
            handleAddCart={handleAddCart}
            bottle={bottle}
          ></Bottle>
        ))}
      </div>
    </div>
  );
};

export default Bottles;
