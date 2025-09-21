import React, { use, useState } from 'react';
import Bottole from '../Bottole/Bottole';
import "./Bottols.css";

const Bottols = ({bottolsPromise}) => {

    const [card, setCard] = useState([]);

    const bottols = use(bottolsPromise);

    const handleBuyNow = (bottole) => {
        // console.log("button will be added to the buy now", bottole)

        const newCard = [...card, bottole];
        setCard(newCard);
    }

    // console.log(bottols);
    return (
        <div>
            <h2>Total bottols : {bottols.length}</h2>

            <h3 className='added-to-card'>Added to Card : <span className='card-length'>{card.length}</span></h3>

            <div className='bottols-container'>
                {
                bottols.map(bottole  => <Bottole
                    key={bottole.id}
                    handleBuyNow = {handleBuyNow}
                    bottole = {bottole}></Bottole>)
                }
            </div>
        </div>
    );
};

export default Bottols;