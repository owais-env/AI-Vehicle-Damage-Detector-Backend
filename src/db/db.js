const mongoose = require('mongoose')

async function connectdb(){
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log('DB connected!')
    } catch (error) {
        console.log('Connection error with mongoose', error)
    }
}

module.exports = connectdb