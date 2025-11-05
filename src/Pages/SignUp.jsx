import React, { useContext } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../Component/Context/AuthContext';
import { updateProfile } from 'firebase/auth';

const SignUp = () => {
    const { singInWithGoogle, createuser, loading, setUser, setLoading } = useContext(AuthContext);

    const hanldeSingUp = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const photoURl = e.target.image.value;
        const password = e.target.password.value;
        console.log({ name, email, photoURl, password })

        createuser(email, password, name, photoURl)
            .then(result => {
                console.log(result.user)
                return updateProfile(result.user, {
                    displayName: name,
                    photoURL: photoURl
                })
                    .then(() => {
                        setUser({ ...result.user, displayName: name, photoURL: photoURl })
                        setLoading(false)
                        return result.user;
                    })
            })
            .catch(error => {
                console.error("Error:", error.message);
            });
    }




    const handleGoogleSignIn = (() => {
        singInWithGoogle()
            .then(result => {
                console.log(result.user)
                const newUser = {
                    name: result.user.displayName,
                    email: result.user.email,
                    image: result.user.photoURL
                }
                fetch("http://localhost:5000/users",{
                    method:"POST",
                    headers:{"content-type":"application/json"},
                    body:JSON.stringify(newUser)
                })
                    .then(res=>res.json())
                    .then(data=>{
                        console.log("after datbase data",data)
                    })
                    .catch(error=>{
                        console.log(error)
                    })
            })
            .catch(error => {
                console.error("Google Sign-In error:", error.message);
                setLoading(false);
            });
    })
    if (loading) {
        return <p>I'm Vengeance</p>
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white my-5 p-8 rounded-2xl shadow-lg w-[550px] h-[650px]">
                <h2 className="text-2xl font-semibold text-center text-gray-900">Register Now!</h2>
                <p className="text-center text-sm text-gray-600 mt-2">
                    Already have an account?{" "}
                    <Link to="/login" className="text-purple-600 font-medium hover:underline">
                        Login
                    </Link>
                </p>

                <form onSubmit={hanldeSingUp} className="mt-6">
                    <label className="block text-sm font-medium text-gray-700 mt-4">
                        Name
                    </label>
                    <input
                        type="text"
                        name='name'
                        placeholder="Enter your Name"
                        className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <label className="block text-sm font-medium text-gray-700 mt-4">
                        Email
                    </label>
                    <input
                        type="email"
                        name='email'
                        placeholder="Enter your email"
                        className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <label className="block text-sm font-medium text-gray-700 mt-4">
                        Image-URL
                    </label>
                    <input
                        type="text"
                        name="image"
                        placeholder="Enter image URL"
                        className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />


                    <label className="block text-sm font-medium text-gray-700 mt-4">
                        Password
                    </label>
                    <input
                        type="password"
                        name='password'
                        placeholder="Enter your password"
                        className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />

                    <div className="text-right mt-2">
                        <a
                            href="#"
                            className="text-sm text-purple-600 hover:underline"
                        >
                            Forgot password?
                        </a>
                    </div>

                    <button
                        type="submit"
                        className="w-full hover:cursor-pointer mt-6 bg-gradient-to-r from-purple-600 to-purple-400 text-white py-2 rounded-lg hover:opacity-90 transition font-medium"
                    >
                        Sign Up
                    </button>

                    <div className="flex items-center my-4">
                        <hr className="flex-grow border-gray-300" />
                        <span className="mx-2 text-sm text-gray-500">OR</span>
                        <hr className="flex-grow border-gray-300" />
                    </div>
                </form>
                <button
                    onClick={handleGoogleSignIn}
                    type="button"
                    className="w-full hover:cursor-pointer flex items-center justify-center gap-2 border border-gray-300 rounded-lg py-2 hover:bg-blue-200 transition"
                >
                    <img
                        src="https://developers.google.com/identity/images/g-logo.png"
                        alt="Google logo"
                        className="w-5 h-5"
                    />
                    <span className="text-sm font-medium text-gray-700">
                        Sign Up With Google
                    </span>
                </button>
            </div>
        </div>
    );
};

export default SignUp;