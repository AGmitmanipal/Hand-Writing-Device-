import express from 'express'
import User from './User.model.js'
import mongoose from 'mongoose'
import cors from 'cors'
let app = express()

app.use(express.json())
app.use(cors())

mongoose.connect('mongodb://127.0.0.1:27017/handInjury').then((res) => {
    console.log('connected')
}).catch(err => console.log('could not connect', err))

app.post('/user', async (req, res) => {
    try {
        let { firstName, lastName, gender } = req.body
        let newUser = new User({ firstName, lastName, gender })
        await newUser.save()
        res.status(201).send({sucess: true, msg: 'Successfully saved'})
    }
    catch (err) {
        res.status(400).send({sucess: false, msg: `not saved with error ${err}`})
    }
})

app.listen(3000)