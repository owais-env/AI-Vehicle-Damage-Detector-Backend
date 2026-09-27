require('dotenv').config()
const app = require('./src/app')
const connectdb = require('./src/db/db')

connectdb()

app.listen(8080, ()=>{
    console.log('Server is running on port 8080')
})