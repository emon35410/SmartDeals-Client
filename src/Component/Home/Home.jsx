import React, { Suspense } from 'react';
import Banner from './Banner';
import LatestProduct from '../LatestProducts/LatestProduct';
import CircularText from "../Animation/CircularText";

const latestProductPromise = fetch("http://localhost:5000/latest-product").then(res => res.json())
const Home = () => {
  return (
    <div>
      <Banner></Banner>
      <Suspense fallback={
        <CircularText>

        </CircularText>
      }>
        <LatestProduct latestProductPromise={latestProductPromise}></LatestProduct>
      </Suspense>
    </div>
  );
};

export default Home;