import React, { Suspense } from 'react';
import ProductsAll from './ProductsAll';
import CircularText from "../Animation/CircularText";

const Allproducs = () => {
    const allProductPromise = fetch("http://localhost:5000/products").then(res => res.json());

    return (
        <div className='bg-[#D9D9D9] py-10'>
            <h1 className='text-5xl py-15 text-center font-bold text-[#001931]'>All <span className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent'>Products</span></h1>
            <Suspense fallback={
                <CircularText>

                </CircularText>
            }>
                <ProductsAll allProductPromise={allProductPromise}></ProductsAll>
            </Suspense>
        </div>
    );
};

export default Allproducs;