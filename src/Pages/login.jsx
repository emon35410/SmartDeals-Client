
import { useContext, useState } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../Component/Context/AuthContext';


const login = () => {

    const { signInUser, singInWithGoogle, setLoading } = useContext(AuthContext);
    const [error, setError] = useState("")

    const handleLogin = (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        console.log("Button Clicked", email, password)

        signInUser(email, password)
            .then(result => {
                console.log(result.user)
            })
            .catch(error => {
                setError(error.message);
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
                fetch("http://localhost:5000/users", {
                    method: "POST",
                    headers: { "content-type": "application/json" },
                    body: JSON.stringify(newUser)
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log("after datbase data", data)
                    })
                    .catch(error => {
                        console.log(error)
                    })
            })
            .catch(error => {
                setError(error.message);
                setLoading(false);
            });
    })
    return (
        <div className="flex items-center justify-center md:min-h-screen bg-gray-100">
            <div className="bg-white p-8 my-5 md:w-[492px] md:h-536px] rounded-2xl shadow-lg ">
                <h2 className="text-2xl font-semibold text-center text-gray-900">Login</h2>
                <p className="text-center text-sm text-gray-600 mt-2">
                    Don’t have an account?{" "}
                    <Link to="/register" className="text-purple-600 font-medium hover:underline">
                        Register Now
                    </Link>
                </p>

                <form onSubmit={handleLogin} className="mt-6">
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
                        Password
                    </label>
                    <input
                        type="password"
                        name='password'
                        placeholder="Enter your password"
                        className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />

                    <div className="text-right mt-2">
                        <Link
                            href="#"
                            className="text-sm text-purple-600 hover:underline"
                        >
                            Forgot password?
                        </Link>
                    </div>
                    {
                        error ? <p className='text-red-500'>{error}</p> : ""
                    }

                    <button
                        type="submit"
                        className="w-full hover:cursor-pointer mt-6 bg-gradient-to-r from-purple-600 to-purple-400 text-white py-2 rounded-lg hover:opacity-90 transition font-medium"
                    >
                        Sign In
                    </button>

                    <div className="flex items-center my-4">
                        <hr className="flex-grow border-gray-300" />
                        <span className="mx-2 text-sm text-gray-500">OR</span>
                        <hr className="flex-grow border-gray-300" />
                    </div>
                </form>
                <Link
                    onClick={handleGoogleSignIn}
                    type="button"
                    className="w-full flex items-center justify-center gap-2 border border-gray-300 rounded-lg py-2 hover:bg-blue-200 transition"
                >
                    <img
                        src="https://developers.google.com/identity/images/g-logo.png"
                        alt="Google logo"
                        className="w-5 h-5"
                    />
                    <span className="text-sm font-medium text-gray-700">
                        Sign In With Google
                    </span>
                </Link>
            </div>
        </div>
    );
};

export default login;