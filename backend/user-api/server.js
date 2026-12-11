import express from 'express'
import User from './User.model.js'
import mongoose from 'mongoose'
import cors from 'cors'

const app = express()
const PORT = Number(process.env.PORT) || 3000
const HOST = process.env.HOST || '127.0.0.1'
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/handInjury'
const ALLOWED_ORIGIN = process.env.FRONTEND_ORIGIN || 'http://localhost:5173'

app.use(express.json({ limit: '16kb' }))
app.use(cors({ origin: ALLOWED_ORIGIN }))

mongoose.connect(MONGO_URI)
        .then(() => console.log('Connected to MongoDB'))
        .catch((error) => console.error('Could not connect to MongoDB:', error.message))

app.get('/health', (_req, res) => {
    const connected = mongoose.connection.readyState === 1
    res.status(connected ? 200 : 503).json({
        status: connected ? 'ok' : 'degraded',
        database: connected ? 'connected' : 'disconnected'
    })
})

app.post('/user', async (req, res) => {
    try {
        const { firstName, lastName, gender } = req.body ?? {}
        const fields = [firstName, lastName, gender]
        if (!fields.every(value => typeof value === 'string' && value.trim())) {
            return res.status(400).json({
                success: false,
                message: 'First name, last name, and gender are required text fields'
            })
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
        return res.status(201).json({
            success: true,
            message: 'Successfully saved',
            userId: newUser._id
        })
    } catch (error) {
        console.error('Could not save user:', error)
        const isValidationError = error.name === 'ValidationError'
        return res.status(isValidationError ? 400 : 500).json({
            success: false,
            message: isValidationError ? 'Invalid user details' : 'Could not save user details'
        })
    }
})

app.use((error, _req, res, next) => {
    void next
    const status = error.status === 413 ? 413 : 400
    const message = status === 413 ? 'Request body is too large' : 'Request body must contain valid JSON'
    return res.status(status).json({ success: false, message })
})

app.listen(PORT, HOST, () => {
    console.log(`User API listening on http://${HOST}:${PORT}`)
})