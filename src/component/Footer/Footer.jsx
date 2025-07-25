import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-component-bg border-t mt-20">
            <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-5 text-text-default items-center">
                <div>
                    <img src="/logo.png" alt="" className='w-52' />
                    <p className="text-sm">
                        Growing communities through shared knowledge, sustainable living, and the love of plants.
                    </p>
                </div>

                <div>
                    <h3 className="font-semibold text-lg mb-2">Quick Links</h3>
                    <ul className="text-sm space-y-1">
                        <li><a href="/" className="hover:underline">Home</a></li>
                        <li><a href="/tips" className="hover:underline">Browse Tips</a></li>
                        <li><a href="/community" className="hover:underline">Community</a></li>
                        <li><a href="/about" className="hover:underline">About</a></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold text-lg mb-2">Get Involved</h3>
                    <p className="text-sm mb-2">Subscribe to our newsletter or connect with us on:</p>
                    <div className="flex gap-4 text-xl">
                        <a href="#" aria-label="Facebook" className="text-green-600 hover:text-green-800 transition">
                            <FaFacebookF />
                        </a>
                        <a href="#" aria-label="Instagram" className="text-green-600 hover:text-green-800 transition">
                            <FaInstagram />
                        </a>
                        <a href="#" aria-label="Twitter" className="text-green-600 hover:text-green-800 transition">
                            <FaTwitter />
                        </a>
                    </div>
                </div>
            </div>
            <div className="text-center text-xs text-gray-500 py-4">
                © {new Date().getFullYear()} GARDENING. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
