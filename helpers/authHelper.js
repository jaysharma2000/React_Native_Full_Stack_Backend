const bcrypt= require('bcrypt')

//using async functions to hash password and compare password for better performance and security
const hashPassword = async (password) =>{
    try{
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)
        return hashedPassword
    }catch(error){
        console.log(`Error in hashPassword ${error.message}`)
    }
}

const comparePassword = async (password, hashedPassword) =>{
    try{
        return await bcrypt.compare(password, hashedPassword)
    }catch(error){
        console.log(`Error in comparePassword ${error.message}`)
    }
}

module.exports = {hashPassword, comparePassword}

// //or using promise based functions  

// exports.hashPassword = (password) => {
//     return new Promise((resolve, reject) =>{
//         bcrypt.genSalt(10, (err, salt) =>{
//             if(err) reject(err)

//             bcrypt.hash(password, salt, (err, hash) =>{
//                 if(err){
//                     reject(err)
//                 }
//                 resolve(hash)
//             })
//         })
//     }) 
// }

// exports.comparePassword = (password, hashed) => {
//      return bcrypt.compare(password, hashed)
// }

