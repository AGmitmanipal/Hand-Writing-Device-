import { useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'

const Dashboard = () => {
    const navigate = useNavigate()
    const [form, setForm] = useState({
        firstName: '',
        lastName: '',
        gender: ''
    })
    const [error, setError] = useState('')
    const [saving, setSaving] = useState(false)

    const handleChange = (event) => {
        setForm(previous => ({ ...previous, [event.target.name]: event.target.value }))
        setError('')
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        if (!form.firstName.trim() || !form.lastName.trim() || !form.gender) {
            setError('Enter your first and last name, then select an option.')
            return
        }

        setSaving(true)
        setError('')
        try {
            await axios.post(`${import.meta.env.VITE_USER_API_URL || 'http://localhost:3000'}/user`, {
                firstName: form.firstName.trim(),
                lastName: form.lastName.trim(),
                gender: form.gender
            })
            setForm({ firstName: '', lastName: '', gender: '' })
            navigate('/model')
        } catch (requestError) {
            setError(
                requestError.response?.data?.message ||
                'Could not save your details. Check that the user API and database are available.'
            )
        } finally {
            setSaving(false)
        }
    }

    return (
        <main className='min-h-screen w-full bg-linear-to-r from-purple-800 to-blue-400 flex flex-col items-center justify-center px-5 pb-12 pt-28'>
            <section className='w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl sm:p-10'>
                <h1 className='mb-2 text-center text-3xl font-bold text-gray-900 sm:text-4xl'>Start the demo</h1>
                <p className='mb-7 text-center text-gray-600'>
                    Demo details are saved to MongoDB before opening manual sensor entry. Use fictional details only; this prototype has no consent or deletion workflow.
                </p>
                <form className='space-y-5' onSubmit={handleSubmit} noValidate>
                    <div>
                        <label className='mb-1 block font-semibold text-gray-800' htmlFor='firstName'>First name</label>
                        <input id='firstName' type='text' name='firstName' autoComplete='given-name' value={form.firstName} onChange={handleChange} className='w-full rounded-lg border border-gray-300 p-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600' />
                    </div>
                    <div>
                        <label className='mb-1 block font-semibold text-gray-800' htmlFor='lastName'>Last name</label>
                        <input id='lastName' type='text' name='lastName' autoComplete='family-name' value={form.lastName} onChange={handleChange} className='w-full rounded-lg border border-gray-300 p-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600' />
                    </div>
                    <fieldset>
                        <legend className='mb-2 font-semibold text-gray-800'>Gender</legend>
                        <div className='flex flex-wrap gap-5 text-gray-700'>
                            {['Male', 'Female', 'Other'].map(option => (
                                <label className='flex items-center gap-2' htmlFor={`gender-${option.toLowerCase()}`} key={option}>
                                    <input id={`gender-${option.toLowerCase()}`} type='radio' name='gender' value={option} checked={form.gender === option} onChange={handleChange} />
                                    {option}
                                </label>
                            ))}
                        </div>
                    </fieldset>
                    {error && <p className='rounded-lg bg-red-50 p-3 text-sm text-red-800' role='alert'>{error}</p>}
                    <button className='w-full rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60' type='submit' disabled={saving}>
                        {saving ? 'Saving details…' : 'Continue to sensor entry'}
                    </button>
                </form>
                <p className='mt-5 text-center text-sm text-slate-600'>
                    Want to try prediction without saving participant details?{' '}
                    <Link className='font-semibold text-blue-700 underline hover:text-blue-900' to='/model'>Open the manual demo</Link>
                </p>
            </section>
        </main>
    )
}

export default Dashboard
