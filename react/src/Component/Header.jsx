// src/components/layout/Header.jsx
import React from 'react';

const Header = () => (
    <header className="bg-white p-6 shadow-md flex justify-between items-center sticky top-0 z-10">
        <h1 className="text-3xl font-bold text-gray-800">Hello, Alex! 👋</h1>
        <div className="flex items-center space-x-4">
            <button className="text-gray-500 hover:text-blue-500 transition duration-150">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
            </button>
            <a href="#" className="text-gray-600 hover:text-blue-500 font-medium text-sm">View Profile</a>
        </div>
    </header>
);

export default Header;