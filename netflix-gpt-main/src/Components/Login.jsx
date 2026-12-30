import { useRef, useState } from "react";
import Header from "./Header";
import { checkValidData } from "../Utils/Validiate";

const Login = () => {

    const [IsSignInForm, setIsSignInForm] = useState(true);
    const name = useRef(null);
    const email = useRef(null);
    const password = useRef(null);
    const [ErrMessage, setErrorMessage] = useState();

    const handleButtonClick = () => {
        const message = checkValidData(
            email.current.value,
            password.current.value,
            name.current?.value
        );
        if (!(message === null)){
            setErrorMessage(message);
        }else{
            setErrorMessage("");
        }
    }

    const toggleForm = () => {
        setIsSignInForm(!IsSignInForm);
    }

    return (
        <div className="relative min-h-screen">
            <Header />
            <div className="absolute inset-0 -z-10">
                <img className="w-full h-full object-cover brightness-75 select-none" src="/Images/NetflixBackGround.jpg" alt="BackGround" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
            </div>
            <form
                onSubmit={(e) => e.preventDefault()}
                className="w-full max-w-[450px] absolute px-16 py-12 bg-black/75 my-28 mx-auto right-0 left-0 text-white rounded"
            >
                <h1 className="font-bold text-3xl mb-7">{IsSignInForm ? "Sign In" : "Sign Up"}</h1>
                {!IsSignInForm && (
                    <input
                        ref={name}
                        type="text"
                        placeholder="Full Name"
                        className="px-4 py-3.5 mb-4 w-full bg-[#333] border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
                    />
                )}
                <input
                    ref={email}
                    type="text"
                    placeholder="Enter email address"
                    className="px-4 py-3.5 mb-4 w-full bg-[#333] border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
                />
                <input
                    ref={password}
                    type="password"
                    placeholder="Password"
                    className="px-4 py-3.5 mb-6 w-full bg-[#333] border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
                />
                <p className="text-red-500 font-semibold text-sm mb-4">{ErrMessage}</p>
                <button
                    className="py-3 bg-[#e50914] hover:bg-[#c11119] w-full rounded font-semibold cursor-pointer transition-colors"
                    onClick={handleButtonClick}
                >
                    {IsSignInForm ? "Sign In" : "Sign Up"}
                </button>
                <div className="flex items-center justify-between text-sm text-gray-400 mt-4">
                    <label className="flex items-center gap-2">
                        <input type="checkbox" className="accent-gray-400 w-4 h-4 cursor-pointer" />
                        <span>Remember me</span>
                    </label>
                    <a href="#" className="hover:underline">Need help?</a>
                </div>
                <p className="text-gray-400 mt-10 text-base">
                    {IsSignInForm ? "New to Netflix?" : "already a user?"}
                    <span
                        className="text-white font-semibold hover:underline cursor-pointer"
                        onClick={toggleForm}>
                        {IsSignInForm ? "Sign up now." : "Sign In"}
                    </span>
                </p>
            </form>
        </div>
    )
}
export default Login;