import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Login = () => {
    const location = useLocation()
    const navigate = useNavigate();
    // Parse the 'mode' query param from URL (either 'login' or 'register')
    const queryParams = new URLSearchParams(location.search);
    const mode = queryParams.get('mode');
    // Initialize state: if mode === 'register', show sign up form, else login form
    const [isLoginMode, setIsLoginMode] = useState(mode !== 'register');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [message, setMessage] = useState('');
    const [showForgotModal, setShowForgotModal] = useState(false);
    const [forgotEmail, setForgotEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [forgotStep, setForgotStep] = useState(1); // 1=email, 2=otp, 3=new password

    // Update state if the query param changes (in case of navigation)
    useEffect(() => {
        setIsLoginMode(mode !== 'register');
    }, [mode]);
    const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(''); // clear any old messages
        try {
            const endpoint = isLoginMode ? 'login' : 'register';
            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: isLoginMode ? undefined : name,
                email,
                password,
                ...(isLoginMode ? {} : { confirmPassword })
            }),
            });

            const data = await response.json();

            if (!response.ok) {
            setMessage(data.message || 'Something went wrong');
            return;
            }

            setMessage(data.message);

            if (isLoginMode) {
                console.log('Successfully Logged in:', data);
                // ✅ Save token or user info in localStorage
                if (data.token) {
                    localStorage.setItem("token", data.token);
                }

                // (optional) save user data too
                if (data.user) {
                    localStorage.setItem("user", JSON.stringify(data.user));
                }
                navigate('/dashboard');
            } else {
                console.log('Successfully Signed Up:', data);
                setIsLoginMode(true);
            }

        } catch (error) {
            console.error(error);
            setMessage('Server error. Please try again.');
        }
    };
    // Step 1 → Send OTP
    const handleForgotEmail = async () => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/forgot-password`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: forgotEmail }),
            });
            const data = await res.json();
            if (!res.ok) {
            setMessage(data.message || "Email not found");
            return;
            }
            setMessage("OTP sent to your email");
            setForgotStep(2);
        } catch (err) {
            setMessage("Server error");
        }
    };
    // Step 2 → Verify OTP
    const handleVerifyOtp = async () => {
    try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/verify-otp`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: forgotEmail, otp }),
        });
        const data = await res.json();
        if (!res.ok) {
        setMessage(data.message || "Invalid OTP");
        return;
        }
        setMessage("OTP Verified");
        setForgotStep(3);
    } catch (err) {
        setMessage("Server error");
    }
    };
    // Step 3 → Reset password
    const handleResetPassword = async () => {
    try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/reset-password`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: forgotEmail, password: newPassword }),
        });
        const data = await res.json();
        if (!res.ok) {
        setMessage(data.message || "Failed to reset");
        return;
        }
        setMessage("Password reset successful!");
        setShowForgotModal(false);
        setForgotStep(1);
    } catch (err) {
        setMessage("Server error");
    }
    };
    return (        
        <>
        <div className='flex items-center justify-center min-h-screen bg-gray-100'>
        <div className='w-[430px] bg-white p-8 rounded-2xl shadow-lg'>
        {/* Header Title */}
        <div className='flex justify-center mb-4'>
            <h2 className='text-3xl font-semibold text-center'> {isLoginMode ? 'Login' : 'Sign Up'}</h2>
        </div>

        {/* Tab Controls */}
        <div className='relative flex h-12 mb-6 border border-gray-300 rounded-full overflow-hidden'>
            <button onClick={() => setIsLoginMode(true)} className={`w-1/2 text-lg font-medium transition-all z-10 ${isLoginMode ? 'text-white' : 'text-black'}`}>Login</button>
            <button onClick={() => setIsLoginMode(false)}className={`w-1/2 text-lg font-medium transition-all z-10 ${!isLoginMode ? 'text-white' : 'text-black'}`}> Sign Up</button>
            <div className={`absolute top-0 h-full w-1/2 rounded-full bg-gradient-to-r from-emerald-600 via-emerald-300 to-emerald-600 ${isLoginMode ? 'left-0' : 'left-1/2'}`}/>
        </div>

        {/* Form Section */}
        <form className='space-y-4' onSubmit={handleSubmit}>
            {!isLoginMode && (
                <input type='text' placeholder='Name' required value={name} onChange={(e) => setName(e.target.value)} className='w-full p-3 border-b-2 border-gray-300 outline-none focus:border-emerald-400 placeholder-gray-600'/>
            )}
            <input type='email' placeholder='Email address' required value={email} onChange={(e) => setEmail(e.target.value)} className='w-full p-3 border-b-2 border-gray-300 outline-none focus:border-emerald-400 placeholder-gray-600'/>

            <input type='password' placeholder='Password' required value={password} onChange={(e) => setPassword(e.target.value)} className='w-full p-3 border-b-2 border-gray-300 outline-none focus:border-emerald-400 placeholder-gray-600'/>

            {!isLoginMode && (
                <input type='password' placeholder='Confirm Password' required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className='w-full p-3 border-b-2 border-gray-300 outline-none focus:border-emerald-400 placeholder-gray-600'/>
            )}
            {/* Forgot Password for Login */}
            {isLoginMode && (
                <div className='text-right'>
                    <p className='text-green-800 hover:underline cursor-pointer' onClick={() => setShowForgotModal(true)}>Forgot Password?</p>
                </div>
            )}
            {/* Submit Button */}
            <button type='submit' className='w-full p-3 bg-gradient-to-r from-emerald-600 via-emerald-300 to-emerald-600 text-white rounded-full font-semibold text-xl hover:shadow-lg hover:opacity-90 transition-shadow'>{isLoginMode ? 'Login' : 'Create Account'}</button>

            {/* Switch Link */}
            <p className='text-center text-gray-700'>
            {isLoginMode ? "Don't have an account? " : 'Already have an account? '}
            <a href='#' onClick={(e) => {e.preventDefault(); setIsLoginMode(!isLoginMode);}} className='text-emerald-600'>{isLoginMode ? 'Sign Up' : 'Login'}</a>
            </p>{message && (<p className='text-center text-red-600 font-medium'>{message}</p>)}
        </form>

        {showForgotModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                <div className="bg-white p-6 rounded-xl w-[380px] shadow-xl">
                    <h3 className="text-xl font-semibold mb-4 text-center">
                        {forgotStep === 1 && "Forgot Password"}
                        {forgotStep === 2 && "Enter OTP"}
                        {forgotStep === 3 && "Reset Password"}
                    </h3>
                    {/* Step 1: Enter Email */}
                    {forgotStep === 1 && (
                        <>
                        <input type="email" placeholder="Enter your email" className="w-full p-3 border rounded mb-4" value={forgotEmail} onChange={(e) => setForgotEmail(e.target.value)}/>
                        <button onClick={handleForgotEmail} className="w-full bg-emerald-600 text-white p-3 rounded"> Send OTP </button>
                        </>
                    )}
                    {/* Step 2: Enter OTP */}
                    {forgotStep === 2 && (
                        <>
                        <input type="text" placeholder="Enter OTP" className="w-full p-3 border rounded mb-4" value={otp} onChange={(e) => setOtp(e.target.value)}/>
                        <button onClick={handleVerifyOtp} className="w-full bg-emerald-600 text-white p-3 rounded"> Verify OTP </button>
                        </>
                    )}
                    {/* Step 3: New Password */}
                    {forgotStep === 3 && (
                        <>
                        <input type="password" placeholder="New Password" className="w-full p-3 border rounded mb-4" value={newPassword} onChange={(e) => setNewPassword(e.target.value)}/>
                        <button onClick={handleResetPassword} className="w-full bg-emerald-600 text-white p-3 rounded"> Reset Password </button>
                        </>
                    )}
                <p className="text-center text-sm text-red-600 mt-3 cursor-pointer" onClick={() => setShowForgotModal(false)}>Close</p>
                </div>
            </div>
            )}
        </div>
        </div>
        </>
    );
};
export default Login;