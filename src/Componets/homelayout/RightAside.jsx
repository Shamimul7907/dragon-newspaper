import React from 'react';
import SocialLogin from './SocialLogin';
import FindUs from './FindUs';
import Qzone from './Qzone';

const  RightAside= () => {
    return (
        <div>
            <div className='mb-8'>
                <SocialLogin></SocialLogin>
                </div>
          <div className='mb-8'>
              <FindUs></FindUs>
          </div>
          <div>
            <Qzone></Qzone>
          </div>
        </div>
    );
};

export default RightAside;