import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
    const navigate = useNavigate()

    const [form, setForm] = useState({
        firstName: '',
        lastName: '',
        gender: ''
    })

    const handle = (e) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (form.firstName && form.lastName && form.gender) {
            try {
                await axios.post(`${import.meta.env.VITE_USER_API_URL || 'http://localhost:3000'}/user`, form)
            }
            catch (err) {
                const message = err.response?.data?.message || 'Could not save your details. Check that the user API is running.'
                alert(message)
                return
            }
            setForm({
                firstName: '',
                lastName: '',
                gender: ''
            })
            alert('All details saved!')
            navigate('/model')
        }
        else {
            alert('Please fill all the details')
        }
    }

    return (
        <div className='h-screen min-h-screen bg-linear-to-r from-purple-800 to-blue-400 w-screen flex flex-col items-center space-y-[50px] justify-center relative top-15 pt-[100px] p-5 pb-[100px]'>
            <h1 className='text-white text-6xl font-bold text-center self-center'>Fill Your Details!</h1>
            <div className='flex flex-col p-5 gap-y-10 rounded bg-white sm:w-lg w-auto '>
                <input type='text' name='firstName' placeholder='Enter First Name' className='border-2 border-gray-400 p-2 text-black bg-white rounded font-bold' value={form.firstName} onChange={handle} required />
                <input type='text' name='lastName' value={form.lastName} placeholder='Enter Last Name' className='border-2 border-gray-400 p-2 text-black bg-white rounded font-bold' onChange={handle} required />
                <p className='border-2 border-gray-400 rounded text-gray-500 font-bold mb-[-20px] bg-white p-2 w-[165px]'>Select Your Gender</p>
                <div className='flex flex-row space-x-5 justify-start items-start'>
                    <label className='flex gap-x-1 items-center font-bold text-gray-500' htmlFor='male'><input id='male' type='radio' name='gender' checked={form.gender === 'Male'} value='Male' onChange={handle} />Male</label>
                    <label className='flex gap-x-1 items-center font-bold text-gray-500' htmlFor='female'><input id='female' type='radio' name='gender' value='Female' checked={form.gender === 'Female'} onChange={handle} />Female</label>
                    <label className='flex gap-x-1 items-center font-bold text-gray-500' htmlFor='other'><input id='other' type='radio' name='gender' value='Other' checked={form.gender === 'Other'} onChange={handle} />Other</label>
                </div>
            </div>
            <button className='border-2 border-amber-300 bg-blue-600 p-2 text-blue-400 rounded-full font-bold hover:scale-110 sm:w-lg hover:text-amber-300 transition-all duration-100 w-auto' type='submit' onClick={handleSubmit}>Try It Now!</button>
        </div>

    )
}

export default Dashboard
