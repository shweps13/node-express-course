require('dotenv').config()

const express = require('express')
const app = express()

const connectDB = require('./db/connect')

const notFoundmiddleware = require('./middleware/not-found')
const errorMiddlware = require('./middleware/error-handler')

// middleware
app.use(express.json())

// rootes
app.get('/', (req, res) => {
    res.send('<h1>Store API</h1><a href="/api/v1/products">products route</a>')
})

app.use(notFoundmiddleware)
app.use(errorMiddlware)

const port = process.env.PORT || 3000

const start = async () => {
    try{
        await connectDB(process.env.MONGO_URI)
        app.listen(port, console.log(`Server is running on ${port}`))
    } catch (err) {
        console.log(err)
    }
}

start() 