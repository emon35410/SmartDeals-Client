import React, { useContext } from 'react';
import { Link } from 'react-router';
import { NavLink } from 'react-router';
import { AuthContext } from '../Context/AuthContext';
import "./Navbar.css"
import CircularText from "../Animation/CircularText";

const Navbar = () => {
    const { user, logOut,loading } = useContext(AuthContext)
    const links = <>
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/allproducts">All Products</NavLink></li>
        {
            user ?
                <>
                    <li><NavLink to="/myproducts">My Products</NavLink></li>
                    <li><NavLink to="/mybids">My Bids</NavLink></li>
                    <li><NavLink to="/createproduct">Create Product</NavLink></li>
                </> : ""
        }
    </>
    

    const handleLogOut = () => {
        logOut()
            .then(() => console.log("User logged out"))
            .catch(error => console.error(error.message));
    }
    if(loading){
        return ""
    }
    return (
        <div className="navbar bg-base-100  shadow-sm">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-4 w-35 p-3 shadow">

                        {
                            links
                        }
                    </ul>
                </div>
                <Link className="btn btn-ghost text-3xl font-bold">Smart<span className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent'>Deals</span></Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {
                        links
                    }
                </ul>
            </div>
            {
                user ? <div className="navbar-end">
                    <img src={user.imageURL} alt="" />
                    <Link onClick={handleLogOut} to="/login" className='btn mr-3 btn-outline btn-primary'>Logout</Link>
                </div> : <div className="navbar-end">

                    <Link to="/login" className='btn mr-3 btn-outline btn-primary'>Login</Link>
                    <Link to="/register" className='btn text-white bg-gradient-to-r  from-[#632EE3] to-[#9F62F2] hover:opacity-80 transition-opacity duration-300'>Singup</Link>

                </div>


            }


        </div>
    );
};

export default Navbar;