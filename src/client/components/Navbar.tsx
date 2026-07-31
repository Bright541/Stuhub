import React from "react";

const Navbar = () => {
    return (
        <nav className="flex justify-between w-full bg-gray-900 text-white p-4 rounded-full  ">
            <a href="/" className="hover:bg-amber-100 px-3 py-2 rounded">
                Item 1
            </a>

            <a href="/" className="hover:bg-amber-100 px-3 py-2 rounded">
                Item 2
            </a>

            <a href="/" className="hover:bg-amber-100 px-3 py-2 rounded">
                Item 3
            </a>
        </nav>
    );
};

export default Navbar;