import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserAuth } from '../context/AuthContext';
import { Search, Bell, User } from 'lucide-react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const { user, logOut } = UserAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logOut();
            navigate('/login');
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 100) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <div className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-netflix-black' : 'bg-gradient-to-b from-black/80 to-transparent'}`}>
            <div className="flex items-center justify-between px-4 py-4 md:px-10">
                <Link to='/'>
                    <img
                        className="h-6 md:h-8 cursor-pointer object-contain"
                        src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
                        alt="Netflix Logo"
                    />
                </Link>

                {user?.email ? (
                    <div className="flex items-center space-x-4 text-white">
                        <div className="hidden md:flex space-x-4 text-sm font-light text-gray-300 mr-4">
                            <span className="cursor-pointer hover:text-white transition">Home</span>
                            <span className="cursor-pointer hover:text-white transition">TV Shows</span>
                            <span className="cursor-pointer hover:text-white transition">Movies</span>
                        </div>
                        <Search className="w-5 h-5 cursor-pointer" />
                        <Bell className="w-5 h-5 cursor-pointer" />
                        <button onClick={handleLogout} className="bg-netflix-red px-3 py-1 text-sm rounded cursor-pointer text-white hover:bg-red-700 transition">
                            Logout
                        </button>
                        <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center cursor-pointer">
                            <User className="w-5 h-5" />
                        </div>
                    </div>
                ) : (
                    <div className="flex items-center space-x-4">
                        <Link to='/login'>
                            <button className="text-white text-sm sm:text-base font-medium">Sign In</button>
                        </Link>
                        <Link to='/signup'>
                            <button className="bg-netflix-red px-4 py-1.5 sm:px-6 sm:py-2 rounded cursor-pointer text-white text-sm sm:text-base font-medium hover:bg-red-700 transition">
                                Sign Up
                            </button>
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Navbar;
