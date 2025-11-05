import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../Context/AuthContext';
import { data } from 'react-router';
import Swal from 'sweetalert2';

const MyBids = () => {
    const { user } = useContext(AuthContext);
    const [bids, setBids] = useState([]);
    useEffect(() => {
        if (user?.email) {
            fetch(`http://localhost:5000/bids?email=${user.email}`)
                .then(res => res.json())
                .then(data => {
                    console.log("After getting data", data)
                    setBids(data);


                })
        }
    }, [user?.email])
    const handleDelete = (_id) => {
    console.log(_id);
    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {
            fetch(`http://localhost:5000/bids/${_id}`, {
                method: "DELETE"
            })
                .then(res => res.json())
                .then(data => {
                    console.log(data);

                    if (data.deletedCount > 0) {
                        Swal.fire({
                            title: "Deleted!",
                            text: "Your bid has been deleted.",
                            icon: "success"
                        });

                        // ✅ Instantly remove from UI
                        const remainingBids = bids.filter(bid => bid._id !== _id);
                        setBids(remainingBids);
                    }
                })
                .catch(err => console.error("Delete error:", err));
        }
    });
};

    return (
        <div>
            <h1>Bids length:{bids.length}</h1>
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
                                <th>Product</th>
                                <th>Seller</th>
                                <th>Bid Price</th>
                                <th>Status</th>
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


                                        {/* {Product } */}
                                        <td>
                                            <div className="flex items-center gap-3">

                                                <div>
                                                    <div className="font-semibold text-gray-900 dark:text-gray-100">
                                                        {bid?.product}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        {/* Buyer info */}
                                        <td>
                                            <div className="flex items-center gap-3">
                                                <div className="avatar">
                                                    <div className="rounded-full h-12 w-12">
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
                                                        {bid?.buyer_email || "N/A"}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="text-purple-600 dark:text-purple-400 font-semibold">
                                            ${bid?.bid_price}
                                        </td>
                                        <td className="text-purple-600  dark:text-purple-400 font-semibold">
                                            {
                                                bid.status === "pending" ? <div className='badge badge-warning'>
                                                    {bid.status}
                                                </div> : <div className='badge badge-success'>
                                                    {bid.status}
                                                </div>
                                            }
                                        </td>

                                        <td>
                                            <button onClick={() => handleDelete(bid._id)} className="btn btn-sm btn-outline btn-primary dark:border-purple-400 dark:text-purple-300 hover:bg-purple-600 hover:text-white transition-all">
                                                Remove Bid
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

export default MyBids;