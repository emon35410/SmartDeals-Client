import React from 'react';
import bgLeft from "../../assets/bg-hero-left.png"
import bgRight from "../../assets/bg-hero-right.png"
import { Search } from 'lucide-react';


const Banner = () => {
    return (
        <div className='w-full flex justify-between  bg-[linear-gradient(128.29deg,_rgba(255,230,252,1),_rgba(224,248,245,1)_100%)] '>
            <div>
                <img src={bgLeft} alt="" />
            </div>
            <div >
                <h1 className='font-bold text-[#001931] text-5xl text-center mt-25'>
                    Deal your <span className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent'>Products</span>
                </h1>
                <h1 className='font-bold text-[#001931] text-5xl mt-5 text-center'>
                    in A <span className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent'>Smart</span> way !
                </h1>
                <p className='mt-5 text-[#627382]'>SmartDeals helps you sell, resell, and shop from trusted local sellers — all in one place!</p>
                <div className="flex mt-6 items-center gap-0 mb-6 max-w-2xl mx-auto">
                    <input
                        type="text"
                        placeholder="search For Products, Categoriees..."
                        className="flex-1 px-6 py-4 text-gray-700 bg-white rounded-l-full border-2 border-r-0 border-gray-200 focus:outline-none focus:border-purple-400 text-base"
                    />
                    <button
                        className="px-6 py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-r-full border-2 border-purple-600 transition-colors duration-200 flex items-center justify-center"
                    >
                        <Search className="w-6 h-6" />
                    </button>
                </div>
                <div className='flex justify-center items-center gap-4'>
                    <button className='btn text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2] hover:opacity-80 transition-opacity duration-300'>Watch all Product</button>
                    <button className='btn btn-outline btn-primary'> <span className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent'>Post an Product</span></button>
                </div>
            </div>
            <div>
                <img src={bgRight} alt="" />
            </div>
        </div>
    );
};

export default Banner;