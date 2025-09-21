import './Bottle.css';

const Bottle = ({bottle,handleAddCart}) => {
    const {img,name, stock}=bottle
    return (
        <div className="cards">
            <img src={img} alt="" />
            <h4>Name: {name}</h4>
            <p>Available: {stock}</p>
            <button onClick={()=>handleAddCart(bottle)}>BUY</button>
        </div>
    );
};

export default Bottle;