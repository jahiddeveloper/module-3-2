import React from 'react';
import "./Bottole.css";

const Bottole = ({bottole, handleBuyNow}) => {
    const {img, name, price, ratings, ratingsCount, stock} = bottole;

    // console.log(bottole)

    return (
        <div className='bottole-card'>
            <img className='img-center' src={img} alt="" />
            <h3>Name : {name}</h3>
            <h4 className='price'>Price : <span className='dolar'>$</span> {price}</h4>
            <p>Rating : <b>{ratings}</b></p>
            <h5>Rating-Count : {ratingsCount}</h5>
            <p>Available : <b>{stock}</b></p>
            <button onClick={() => handleBuyNow(bottole)} className='buy-now'>Buy Now</button>
        </div>
    );
};

export default Bottole;