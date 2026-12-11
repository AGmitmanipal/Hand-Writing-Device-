import express from 'express'
import User from './User.model.js'
import mongoose from 'mongoose'
import cors from 'cors'

const app = express()
const PORT = Number(process.env.PORT) || 3000
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/handInjury'
const ALLOWED_ORIGIN = process.env.FRONTEND_ORIGIN || 'http://localhost:5173'

app.use(express.json())
app.use(cors({ origin: ALLOWED_ORIGIN }))

mongoose.connect(MONGO_URI)
        .then(() => console.log(`Connected to MongoDB: ${MONGO_URI}`))
        .catch((error) => console.error('Could not connect to MongoDB:', error.message))

app.get('/health', (_req, res) => {
        res.json({
            status: mongoose.connection.readyState === 1 ? 'ok' : 'degraded',
            database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
        })
})

app.post('/user', async (req, res) => {
    try {
            const { firstName, lastName, gender } = req.body
            if (!firstName?.trim() || !lastName?.trim() || !gender?.trim()) {
                return res.status(400).json({ success: false, message: 'First name, last name, and gender are required' })
            }
            if (mongoose.connection.readyState !== 1) {
                return res.status(503).json({ success: false, message: 'Database is unavailable' })
            }
            const newUser = new User({
                firstName: firstName.trim(),
                lastName: lastName.trim(),
                gender: gender.trim()
            })
            await newUser.save()
            return res.status(201).json({ success: true, message: 'Successfully saved', userId: newUser._id })
        } catch (error) {
            console.error('Could not save user:', error)
            return res.status(400).json({ success: false, message: 'Could not save user details' })
        }
})

app.listen(PORT, () => {
        console.log(`User API listening on http://127.0.0.1:${PORT}`)
})