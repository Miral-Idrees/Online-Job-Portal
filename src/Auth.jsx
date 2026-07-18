import React, { useState } from 'react';
import { auth } from './firebase.config';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  sendPasswordResetEmail 
} from "firebase/auth";
import { useNavigate } from 'react-router-dom';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false); // For Show/Hide toggle
    const navigate = useNavigate();

    // --- Login/Signup Logic ---
    const handleAuth = async () => {
        try {
            if (isLogin) {
                await signInWithEmailAndPassword(auth, email, password);
                alert("Logged in successfully!");
            } else {
                await createUserWithEmailAndPassword(auth, email, password);
                alert("Account created successfully!");
            }
            navigate("/home"); // Login ke baad home par bhej dega
        } catch (error) {
            alert(error.message);
        }
    };

    // --- Forgot Password Logic ---
    const handleForgot = async () => {
        if (!email) {
            alert("Please enter your email address first.");
            return;
        }
        try {
            await sendPasswordResetEmail(auth, email);
            alert("Password reset link sent to your email!");
        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-md w-96">
                <h2 className="text-2xl font-bold mb-6 text-center">
                    {isLogin ? "Login" : "Sign Up"}
                </h2>

                {/* Email Input */}
                <input
                    type="email"
                    placeholder="Email"
                    className="w-full p-2 mb-4 border rounded outline-none focus:border-blue-500"
                    onChange={(e) => setEmail(e.target.value)}
                />

                {/* Password Input with Toggle */}
                <div className="relative w-full mb-2">
                    <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Password"
                        className="w-full p-2 border rounded outline-none focus:border-blue-500"
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-2 text-sm text-gray-600 font-medium"
                    >
                        {showPassword ? "Hide" : "Show"}
                    </button>
                </div>

                {/* Forgot Password Link */}
                {isLogin && (
                    <div className="text-right mb-4">
                        <span 
                            onClick={handleForgot}
                            className="text-xs text-blue-600 cursor-pointer hover:underline"
                        >
                            Forgot Password?
                        </span>
                    </div>
                )}

                <button
                    onClick={handleAuth}
                    className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition"
                >
                    {isLogin ? "Login" : "Create Account"}
                </button>

                <p className="mt-4 text-center text-sm">
                    {isLogin ? "Don't have an account?" : "Already have an account?"}
                    <span
                        className="text-blue-600 cursor-pointer ml-1 font-bold"
                        onClick={() => setIsLogin(!isLogin)}
                    >
                        {isLogin ? "Sign Up" : "Login"}
                    </span>
                </p>
            </div>
        </div>
    );
};

export default Auth;