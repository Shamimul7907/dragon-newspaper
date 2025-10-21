import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Componets/Header';
import LeatestNews from '../Componets/LeatestNews';
import Navbar from '../Componets/Navbar';
import LeftAside from '../Componets/homelayout/LeftAside';
import RightAside from '../Componets/homelayout/RightAside';

const HomeLayout = () => {
    return (
        <div>
            <header>
                <Header></Header>
                <section className='w-11/12 mx-auto my-7'>
                    <LeatestNews></LeatestNews>
                </section>
                <nav className='w-11/12 mx-auto my-7'>
                    <Navbar></Navbar>
                </nav>
            </header>
            <main className='w-11/12 mx-auto my-10 *: grid grid-cols-12 gap-9'>
                <section className='left-nav col-span-3 sticky top-0 h-fit'>
                      <LeftAside></LeftAside>
                </section>
                <section className='main col-span-6'>
                    <Outlet></Outlet>
                </section>
                <section className='right-nav col-span-3 sticky top-0 h-fit'>
                     <RightAside></RightAside>
                </section>
            </main>
        </div>
    );
};

export default HomeLayout;