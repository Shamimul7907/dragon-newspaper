import React from 'react';
import classImg from "../../assets/class.png";
import swimImg from "../../assets/swimming.png"
import playImg from "../../assets/playground.png"
const Qzone = () => {
    return (
        <div className='bg-base-200 rounded-2xl p-5'>
            <h2 className='text-xl font-bold'>Qzone</h2>
            <div>
                <img src={swimImg} alt="" />
                <img src={classImg} alt="" />
                <img src={playImg} alt="" />
            </div>
        </div>
    );
};

export default Qzone;