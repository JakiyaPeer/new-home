
import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-white text-2xl font-bold">
          My App
        </h1>

        {/* Navigation Links */}
        <ul className="flex items-center gap-8">
        
            <a href="/" className="text-white hover:text-yellow-300">Home</a>
          
          
            <a href="/about" className="text-white hover:text-yellow-300">About Us</a>
          
          
            <a href="/contact" className="text-white hover:text-yellow-300">Contact</a>
          
        
            <a href="/login" className="text-white hover:text-yellow-300">Login</a>
        
         
            <a
              href="/register"
              className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-100"
            >
              Register
            </a>
         
        </ul>

      </div>
    </nav>
  );
};

export default Navbar;
