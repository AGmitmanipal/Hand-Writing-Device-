import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {
    return (
        <div>
            <div className='flex flex-row flex-nowrap justify-around items-center h-15 w-screen min-w-screen p-5 bg-linear-to-r from-blue-800 to-blue-400 sm:gap-4'>
                <NavLink className={({isActive})=>isActive? "text-amber-300 text-center p-2 font-bold text-md border-2 border-blue-200 rounded-4xl": "text-amber-300 text-center p-2 hover:text-md hover:font-bold hover:text-blue-300 transition-all duration-100"} to='/home'>Home</NavLink>
                <NavLink className={({isActive})=>isActive? "text-amber-300 text-center p-2 font-bold text-md border-2 border-blue-200 rounded-4xl": "text-amber-300 text-center p-2 hover:text-md hover:font-bold hover:text-blue-300 transition-all duration-100"} to='/buy'>Order</NavLink>
                <NavLink className={({isActive})=>isActive? "text-amber-300 text-center p-2 font-bold text-md border-2 border-blue-200 rounded-4xl": "text-amber-300 text-center p-2 hover:text-md hover:font-bold hover:text-blue-300 transition-all duration-100"} to='/instruct'>Intructions</NavLink>
                <NavLink className={({isActive})=>isActive? "text-amber-300  text-center p-2 font-bold text-md border-2 border-blue-200 rounded-4xl": "text-amber-300 text-center p-2 hover:text-md hover:font-bold hover:text-blue-300 transition-all duration-100"} to='/contact'>Contacts</NavLink>
            </div>
        </div>
    )
}

export default Navbar
