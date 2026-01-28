import { MapPin } from 'lucide-react'
import React from 'react'
import { BsPciCard } from 'react-icons/bs';
import { FaCaretDown } from 'react-icons/fa';
import { Link, NavLink } from 'react-router'

export default function Navbar() {
    const location = false;
    return (
        <div className='bg-white py-3 shadow-2xl'>
            <div className='max-w-6xl mx-auto flex justify-between items-center'>
                {/* logo sections */}
                <div className='flex gap-5 items-center'>
                    <Link to={"/"}><h1 className='font-bold text-3xl'> <span className='text-red-500 font-serif'>Z</span>apto</h1> </Link>
                    <div className='flex gap-1 cursor-pointer text-gray-700 items-center'>
                        <MapPin className='text-red-500' />
                        <span className='font-semibold'>{location ? <div></div> : "Add Address"}</span>
                        <FaCaretDown />
                    </div>
                </div>

                {/* menu sectiosn */}
                <nav className='flex gap-5 relative'>
                    <ul className='flex gap-7 items-center font-semibold'>
                        <NavLink to={"/"} className={({isActive})=> `${isActive ? "border-b-3 border-red-500 transition-all" : "text-black"} cursor-pointer`}><li>Home</li></NavLink>
                        <NavLink to={"/productpage"} className={({isActive})=> `${isActive ? "border-b-3 border-red-500 transition-all" : "text-black"} cursor-pointer`}><li>Products</li></NavLink>
                        <NavLink to={"/about"} className={({isActive})=> `${isActive ? "border-b-3 border-red-500 transition-all" : "text-black"} cursor-pointer`}><li>About</li></NavLink>
                        <NavLink to={"/contactpage"} className={({isActive})=> `${isActive ? "border-b-3 border-red-500 transition-all" : "text-black"} cursor-pointer`}><li>Contact</li></NavLink>
                    </ul>

                    {/* card */}
                    <Link to={"/card"}>
                    <BsPciCard className='h-7 w-7'></BsPciCard>
                    <span className='bg-red-500 px-2 rounded-full absolute -top-3 -right-3 text-white'>0</span>
                    </Link>
                </nav>
            </div>
            <h1>Navbar</h1>
        </div>
    )
}
