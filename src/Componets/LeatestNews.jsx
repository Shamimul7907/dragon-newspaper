import React from 'react';
import Marquee from 'react-fast-marquee';

const LeatestNews = () => {
    return (
        <div className='flex items-center bg-base-200 p-3 gap-5'>
            <p className='text-base-100 bg-secondary px-3 py-2'>Latest</p>
            <Marquee className='flex gap-8 '>
<div>
                <p className='font-bold'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dignissimos ut consectetur doloremque autem id aut impedit beatae itaque voluptatum ullam.</p>

</div>
<div>
                <p className='font-bold'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dignissimos ut consectetur doloremque autem id aut impedit beatae itaque voluptatum ullam.</p>

</div>
<div>
                <p className='font-bold'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dignissimos ut consectetur doloremque autem id aut impedit beatae itaque voluptatum ullam.</p>

</div>
            </Marquee>

        </div>
    );
};

export default LeatestNews;