import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { signOut } from "firebase/auth";
import { auth } from "../../firebase.config";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // My Jobs page par background change karne ke liye logic
  const isMyJobsPage = location.pathname === '/my-jobs';

  const handleLogout = async () => {
    try {
      await signOut(auth);
      alert("Logged out successfully!");
      // Logout hone ke baad user ko login page par bhej dega
      navigate("/"); 
    } catch (error) {
      console.error("Logout Error:", error);
      alert("Error logging out: " + error.message);
    }
  };

  return (
    <div className={`h-20 flex items-center w-full text-white transition-all duration-300 ${isMyJobsPage ? 'bg-zinc-900 border-b border-purple-900/30' : 'bg-transparent'}`}>
        {/* Logo Section */}
        <div className='text-3xl pl-20 font-bold tracking-tighter'>
          Joboard<span className='text-purple-500'>.</span>
        </div>
        
        {/* Navigation Links and Logout Button */}
        <div className='flex gap-10 ml-auto pr-20 items-center'>
            <Link to="/home" className='font-medium hover:text-purple-400 transition-colors'>Home</Link>
            <Link to="/my-jobs" className='font-medium hover:text-purple-400 transition-colors'>My Jobs</Link>
            
            {/* Witch Theme Compatible Logout Button */}
            <button 
              onClick={handleLogout} 
              className='bg-purple-700/20 border border-purple-500 px-5 py-1.5 rounded-full text-sm font-semibold hover:bg-purple-600 hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(168,85,247,0.2)]'
            >
              Logout
            </button>
        </div>
    </div>
  )
}

export default Navbar