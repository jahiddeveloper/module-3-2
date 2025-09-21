import React, { use } from 'react';
import Bottole from '../Bottole/Bottole';
import "./Bottols.css";

const Bottols = ({bottolsPromise}) => {
    const bottols = use(bottolsPromise);

    // console.log(bottols);
    return (
        <div>
            <h2>Total bottols : {bottols.length}</h2>

            <div className='bottols-container'>
                {
                bottols.map(bottole  => <Bottole
                    key={bottole.id}
                    bottole = {bottole}></Bottole>)
                }
            </div>
        </div>
    );
};

export default Bottols;