const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const colors = require('colors')
const morgan = require('morgan')
const connectDb = require('./config/db')

//doteenv is used to load environment variables from a .env file into process.env
dotenv.config()

connectDb()

//rest object is used to create a new express application
const app = express()

//middleware
app.use(cors())
app.use(express.json())
app.use(morgan('dev'))

//routes
// app.get("/", (req, res) =>{
//     res.status(200).json(
//         {
//             success: true,
//             message: "Welcome to the Full stack application"
//         }
//     )

// }) 

app.use("/api/v1/auth", require('./routes/userRoutes'))
app.use("/api/v1/post", require('./routes/postRoutes'))

app.get("/", (req, res) =>{
   res.status(200).send({
      success: true,
      message: "Welcome to the Full stack application, node server is running"
   })
})


const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
   console.log(`Server is running on port ${PORT}`.bgGreen.white)
})





 