
import { ArrowLeft } from 'lucide-react';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { data, useLoaderData, useNavigate } from 'react-router';
import { AuthContext } from '../Context/AuthContext';
import Swal from 'sweetalert2';

const ProductDetails = () => {
    const productDetails = useLoaderData();
    const { user } = useContext(AuthContext)
    const [bids, setBids] = useState([])

    const bidModalRef = useRef(null);
    const handleBid = () => {
        bidModalRef.current.showModal();
    }
    const navigation = useNavigate();
    const handleSubmit = (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const name = e.target.name.value;
        const bid = e.target.bid.value;
        const contact = e.target.contactInfo.value;
        console.log({ _id, email, name, bid, image, contact })
        const newBid = {
            product: _id,
            buyer_image: user?.photoURL,
            buyer_name: name,
            buyer_contact: contact,
            buyer_email: email,
            bid_price: bid,
            status: 'pending'
        }
        fetch("http://localhost:5000/bids", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(newBid)
        })
            .then(res => res.json())
            .then(data => {
                if (data.insertedId) {
                    bidModalRef.current.close();
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "Your work has been saved",
                        showConfirmButton: false,
                        timer: 1500
                    });
                    newBid._id = data.insertedId;
                    const newBids = [...bids,newBid]
                    newBids.sort((a,b)=>b.bid_price-a.bid_price)
                    setBids(newBids)
                }
            })
    }
    console.log(productDetails)
    if (!productDetails) {
        return (
            <div className="text-center text-red-500 font-semibold mt-10">
                ❌ No product details found.
            </div>
        );
    }
    const { _id, title, condition, description, image, price_max, price_min, created_at, usage, status, email, seller_image, seller_name, seller_contact, location } = productDetails;

    useEffect(() => {
        fetch(`http://localhost:5000/products/bids/${_id}`)
            .then(res => res.json())
            .then(data => {
                console.log("Bid Data ", data);
                setBids(data);
            })
            .catch(err => console.error("Error fetching bids:", err));
    }, [_id]);

    return (
        <div className='bg-[#D9D9D9]'>
            <div className='w-11/12 mx-auto py-10 '>
                {/* Product info  */}
                <div className="max-w-7xl mx-auto">
                    {/* Back Button */}

                    <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
                        <div className='grid-cols-1'>
                            <div className=" rounded-lg overflow-hidden aspect-square">
                                <img
                                    src={image}
                                    alt={title}
                                    className="w-[600px] h-[500px] object-cover"
                                />
                            </div>
                            <div className="mt-3 bg-white rounded-lg p-5 shadow-sm">
                                <h2 className="text-2xl font-bold text-gray-900 mb-6">Product Description</h2>

                                <div className="grid  md:grid-cols-2 gap-6 ">
                                    <div>
                                        <span className="text-purple-600 font-semibold">Condition : </span>
                                        <span className="text-gray-900 font-medium">{condition}</span>
                                    </div>
                                    <div>
                                        <span className="text-purple-600 font-semibold">Usage Time : </span>
                                        <span className="text-gray-900 font-medium">{usage}</span>
                                    </div>
                                </div>

                                <div className="border-t border-gray-200 pt-3">
                                    <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                                        {description}
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className='grid-cols-1'>
                            <button
                                onClick={() => navigation(-1)}
                                className="flex hover:cursor-pointer items-center gap-2 text-gray-700 hover:text-gray-900 mb-6 font-medium"
                            >
                                <ArrowLeft className="w-5 h-5" />
                                Back To Products
                            </button>
                            <div className="space-y-6">
                                {/* Title and Category */}
                                <div>
                                    <h1 className="text-4xl font-bold text-gray-900 mb-3">
                                        {title}
                                    </h1>
                                    <span className="inline-block px-4 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                                        {condition}
                                    </span>
                                </div>

                                {/* Price */}
                                <div>
                                    <div className="text-3xl font-bold text-green-600">
                                        ${price_min} - {price_max}
                                    </div>
                                    <p className="text-gray-600 mt-1">Price starts from</p>
                                </div>

                                {/* Product Details */}
                                <div className="bg-white rounded-lg p-6 shadow-sm">
                                    <h2 className="text-xl font-bold text-gray-900 mb-4">Product Details</h2>
                                    <div className="space-y-2">
                                        <div className="flex">
                                            <span className="font-semibold text-gray-700 w-32">Product ID:</span>
                                            <span className="text-gray-600">{_id}</span>
                                        </div>
                                        <div className="flex">
                                            <span className="font-semibold text-gray-700 w-32">Posted:</span>
                                            <span className="text-gray-600">{created_at}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Seller Information */}
                                <div className="bg-white rounded-lg p-6 shadow-sm">
                                    <h2 className="text-xl font-bold text-gray-900 mb-4">Seller Information</h2>

                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-14 h-14 bg-gray-300 rounded-full overflow-hidden">
                                            <img
                                                src={seller_image}
                                                alt={seller_name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-900">{seller_name}</h3>
                                            <p className="text-sm text-gray-600">{email}</p>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex">
                                            <span className="font-semibold text-gray-700 w-24">Location:</span>
                                            <span className="text-gray-600">{location}</span>
                                        </div>
                                        <div className="flex">
                                            <span className="font-semibold text-gray-700 w-24">Contact:</span>
                                            <span className="text-gray-600">{seller_contact}</span>
                                        </div>
                                        <div className="flex items-center">
                                            <span className="font-semibold text-gray-700 w-24">Status:</span>
                                            <span className="inline-block px-3 py-1 bg-yellow-400 text-gray-900 rounded-full text-sm font-semibold">
                                                {status}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Buy Button */}
                                <button
                                    onClick={handleBid}
                                    className="w-full hover:cursor-pointer bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold py-3 rounded-lg transition-all duration-300 text-lg shadow-lg"
                                >
                                    I Want Buy This Product
                                </button>
                                {/* Open the modal using document.getElementById('ID').showModal() method */}
                                {/* <button className="btn" onClick={() => document.getElementById('my_modal_5').showModal()}>open modal</button> */}
                                <dialog ref={bidModalRef} className="modal modal-bottom sm:modal-middle">
                                    <div className="modal-box">

                                        <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">
                                            Give Seller Your Offered Price
                                        </h1>

                                        <form onSubmit={handleSubmit} className="space-y-6">
                                            {/* Buyer Name  */}
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <div>
                                                    <label htmlFor="buyerName" className="block text-sm font-medium text-gray-700 mb-2">
                                                        Buyer Name
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="name"
                                                        readOnly defaultValue={user?.displayName}

                                                        placeholder="Your name"
                                                        required
                                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                                                    />
                                                </div>
                                                {/* Email */}
                                                <div>
                                                    <label htmlFor="buyerEmail" className="block text-sm font-medium text-gray-700 mb-2">
                                                        Buyer Email
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="email"
                                                        readOnly defaultValue={user?.email}

                                                        placeholder="Your Email"
                                                        required
                                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                                                    />
                                                </div>
                                            </div>

                                            {/* Bid your Price */}
                                            <div>
                                                <label htmlFor="offeredPrice" className="block text-sm font-medium text-gray-700 mb-2">
                                                    Bid your Price
                                                </label>
                                                <input
                                                    type="text"
                                                    name="bid"


                                                    placeholder="Bid Your Price"
                                                    required
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                                                />
                                            </div>

                                            {/* Contact Info */}
                                            <div>
                                                <label htmlFor="contactInfo" className="block text-sm font-medium text-gray-700 mb-2">
                                                    Contact Info
                                                </label>
                                                <input
                                                    type="text"
                                                    name="contactInfo"

                                                    placeholder="Contact Info"
                                                    required
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                                                />
                                            </div>

                                            {/* Buttons */}
                                            <div className="flex justify-end gap-4 pt-4">
                                                <button
                                                    type="button"
                                                    className="btn btn-outline btn-error"
                                                    onClick={() => bidModalRef.current.close()}
                                                >
                                                    Cancel
                                                </button>

                                                <button
                                                    type="submit"
                                                    className="px-4 hover:cursor-pointer py-2 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold rounded-lg transition-all duration-200 shadow-md"
                                                >
                                                    Submit Bid
                                                </button>
                                            </div>

                                        </form>
                                    </div>


                                </dialog>
                            </div>
                        </div>
                    </div>



                    {/* Product Description - Full Width Below */}

                </div>
                {/* Product Bids */}
                <div>

                </div>
            </div>

            <div className="w-11/12 mx-auto font-bold pt-10 pb-20 transition-colors duration-300">
                {/* Title */}
                <h1 className="text-4xl sm:text-5xl text-center md:text-left">
                    Bids for this product :{" "}
                    <span className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
                        {bids.length}
                    </span>
                </h1>

                {/* Table Section */}
                <div className="overflow-x-auto my-8 bg-white dark:bg-gray-800 shadow-lg rounded-2xl">
                    <table className="table w-full">
                        {/* Table Head */}
                        <thead className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-100">
                            <tr>
                                <th>SL No</th>
                                <th>Buyer Name</th>
                                <th>Buyer Email</th>
                                <th>Bid Price</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        {/* Table Body */}
                        <tbody>
                            {bids.length > 0 ? (
                                bids.map((bid, index) => (
                                    <tr
                                        key={bid._id || index}
                                        className="hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors duration-200"
                                    >
                                        <td className="text-gray-800 dark:text-gray-200">{index + 1}</td>

                                        {/* Buyer info */}
                                        <td>
                                            <div className="flex items-center gap-3">
                                                <div className="avatar">
                                                    <div className="mask mask-squircle h-12 w-12">
                                                        <img
                                                            src={bid?.buyer_image || "https://img.daisyui.com/images/profile/demo/2@94.webp"}
                                                            alt={bid?.buyer_name}
                                                        />
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="font-semibold text-gray-900 dark:text-gray-100">
                                                        {bid?.buyer_name}
                                                    </div>
                                                    <div className="text-sm text-gray-500 dark:text-gray-400">
                                                        {bid?.buyer_contact || "N/A"}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="text-gray-700 dark:text-gray-200">
                                            {bid?.buyer_email}
                                        </td>

                                        <td className="text-purple-600 dark:text-purple-400 font-semibold">
                                            ${bid?.bid_price}
                                        </td>

                                        <td>
                                            <button className="btn btn-sm btn-outline btn-primary dark:border-purple-400 dark:text-purple-300 hover:bg-purple-600 hover:text-white transition-all">
                                                Details
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan="5"
                                        className="text-center py-8 text-gray-500 dark:text-gray-400"
                                    >
                                        No bids available for this product.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
};

export default ProductDetails;