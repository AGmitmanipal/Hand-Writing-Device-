import React from 'react'
import { useState } from 'react'
import axios from 'axios'

const Dashboard = () => {

    const [form, setForm] = useState({
        firstName: '',
        lastName: '',
        gender: ''
    })

    const handle = (e)=>{
        setForm(prev=>({...prev, [e.target.name]: e.target.value}))
    }

    const handleSubmit = async(e)=>{
        e.preventDefault()
        try{
            const res = await axios.post('http://localhost:3000/user', form)
            console.log('Saved:', res.data)
        }
        catch(err){
            console.log(err)
        }
        setForm({
            firstName: '',
            lastName: '',
            gender: ''
        })
    }

    return (
        <div>
            <form className='flex w-full flex-col items-center'>
            <div className='flex flex-col h-screen items-center space-y-[100px] w-1/2 justify-center border-2 border-amber-950'>
            <div className='flex flex-col h-screen items-start space-y-[100px] w-1/2 justify-center'>
                <input type='text' name='firstName' placeholder='Enter First Name' className='p-2 border border-amber-950' value={form.firstName} onChange={handle} required/>
                <input type='text' name='lastName' value={form.lastName} placeholder='Enter Last Name' className='p-2 border border-amber-950' onChange={handle} required/>
                <div className='flex flex-col gap-y-2'>
                    <p className='mb-5'>Select Your Gender</p>
                    <label className='flex gap-x-1 items-center' htmlFor='male'><input id='male' type='radio' name='gender' checked={form.gender==='Male'} value='Male' onChange={handle}/>Male</label>
                    <label className='flex gap-x-1 items-center' htmlFor='female'><input id='female' type='radio' name='gender' value='Female' checked={form.gender==='Female'} onChange={handle}/>Female</label>
                    <label className='flex gap-x-1 items-center' htmlFor='other'><input id='other' type='radio' name='gender' value='Other' checked={form.gender==='Other'} onChange={handle}/>Other</label>
                </div>
                <button type='submit' onClick={handleSubmit}>Submit</button>
            </div>
            </div>
                
            </form>
        </div>
    )
}

export default Dashboard
