import React from 'react';
import { FcGoogle } from 'react-icons/fc';
import { ImGithub } from 'react-icons/im';

const SocialLogin = () => {
    return (
        <div>
            <h2 className='text-xl font-bold mb-5'>Login With</h2>
             <div className=''>
                <button className='btn btn-outline btn-info w-full mb-5'><FcGoogle size={24}/>Login With Google</button>
                <button className='btn btn-outline btn-primary w-full'><ImGithub size={24} color='red' />
Login With Github</button>
                </div>      
        </div>
    );
};

export default SocialLogin;