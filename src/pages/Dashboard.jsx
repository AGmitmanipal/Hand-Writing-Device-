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
                const res = await axios.post('http://localhost:3000/user', form)
                console.log('Saved:', res.data)
            }
            catch (err) {
                console.log(err)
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

        <div className='h-screen min-h-screen bg-linear-to-r from-purple-800 to-blue-400 w-screen flex flex-col items-center space-y-[100px] justify-center relative top-15 pt-[50px] p-5 '>
            <div className='flex flex-col p-5 gap-y-10 border-4 border-yellow-300 rounded bg-blue-400 sm:w-lg w-auto '>
                <input type='text' name='firstName' placeholder='Enter First Name' className='p-2 border border-amber-300 text-blue-100 rounded font-bold' value={form.firstName} onChange={handle} required />
                <input type='text' name='lastName' value={form.lastName} placeholder='Enter Last Name' className='p-2 border border-amber-300 font-bold rounded text-blue-100' onChange={handle} required />
                <div className='flex flex-col gap-y-2 justify-self-start'>
                    <p className='mb-5 text-blue-100 font-bold'>Select Your Gender</p>
                    <label className='flex gap-x-1 items-center font-bold text-blue-100' htmlFor='male'><input id='male' type='radio' name='gender' checked={form.gender === 'Male'} value='Male' onChange={handle} />Male</label>
                    <label className='flex gap-x-1 items-center font-bold text-blue-100' htmlFor='female'><input id='female' type='radio' name='gender' value='Female' checked={form.gender === 'Female'} onChange={handle} />Female</label>
                    <label className='flex gap-x-1 items-center font-bold text-blue-100' htmlFor='other'><input id='other' type='radio' name='gender' value='Other' checked={form.gender === 'Other'} onChange={handle} />Other</label>
                </div>
            </div>
            <button className='border-2 border-amber-300 bg-blue-600 p-2 text-blue-400 rounded-full font-bold hover:scale-110 sm:w-lg hover:text-amber-300 transition-all duration-100 w-auto' type='submit' onClick={handleSubmit}>Try It Now!</button>
        </div>

    )
}

export default Dashboard
