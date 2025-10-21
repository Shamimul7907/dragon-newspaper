import React from 'react';
import img from '../assets/logo.png'
import { format } from 'date-fns';
const Header = () => {
    return (
        <div className='flex flex-col items-center'>
          
            <img className='w-[400px]' src={img} alt="" />
            <p className='mt-5 text-accent'>Journalism Without Fear or Favour</p>
           <p className='mt-5 font-semibold'>{format(new Date(),"EEEE,MMMM dd, yyyy")}</p>
        
        </div>
    );
};

export default Header;