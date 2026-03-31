const mongoose = require('mongoose');
const colors = require('colors')

const connectDb = async () =>{
    try{
        await mongoose.connect(process.env.MONGO_URL)
        console.log(`Connected to MongoDB ${mongoose.connection.host}` .bgCyan.white)
    }catch(error){
        console.log(`Error connecting to MongoDB ${error.message}`.bgRed.white)
    }
}

module.exports = connectDb