import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {
    return (
        <div>
            <div className='flex flex-row flex-nowrap justify-around items-center h-15 w-screen min-w-screen p-5 bg-linear-to-r from-blue-800 to-blue-400 sm:gap-2 border-b-4 border-amber-300 fixed z-20'>
                <Link to='/' aria-label="Go to dashboard"><img className='size-5 mr-10 sm:size-10 hover:scale-x-130 transition-all duration-100 ease-in-out' src='/arrow.png' alt="" /></Link>
                    <NavLink className={({ isActive }) => isActive ? "active" : "inactive"} to='/home'>Home</NavLink>
                    <NavLink className={({ isActive }) => isActive ? "active" : "inactive"} to='/buy'>Project</NavLink>
                    <NavLink className={({ isActive }) => isActive ? "active" : "inactive"} to='/instruct'>Instructions</NavLink>
                    <NavLink className={({ isActive }) => isActive ? "active" : "inactive"} to='/contact'>Contacts</NavLink>
                </div>
        </div>
    )
}

export default Navbar
