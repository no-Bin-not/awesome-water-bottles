const getCartFromLocalStorage = ()=>{
    const storedCartString=localStorage.getItem('cart')

    if(storedCartString){
        const cartjson=JSON.parse(storedCartString)
        return cartjson
    }
    return []
}
const saveCartToLocalStorage =cart=>{
    const cartstring=JSON.stringify(cart)
    localStorage.setItem('cart',cartstring)
}

const addItemToCartLocalStorage = id=>{
    const cart=getCartFromLocalStorage()
    const newCart=[...cart,id]
    saveCartToLocalStorage(newCart)
}

const removeFromLS=id=>{
    const storedCart= getCartFromLocalStorage()
    const remainingCart=storedCart.filter(storedId=> storedId !== id)
    saveCartToLocalStorage(remainingCart)
}
export {getCartFromLocalStorage as getCart, addItemToCartLocalStorage as addToStordedCart, removeFromLS}