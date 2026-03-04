import React from 'react'

const Navbar = () => {
    return (
        <nav className="flex justify-between p-5 bg-purple-800 text-white py-2">
            <div className="image">
                <span className="font-bold text-lg mx-8">TODO List</span>
            </div>
            <ul className="flex gap-8 mx-9">
                <li className = "cursor-pointer hover:font-bold transition-all" >Home</li>
                <li className = "cursor-pointer hover:font-bold transition-all">About</li>
            </ul>
        </nav>
    )
}

export default Navbar
