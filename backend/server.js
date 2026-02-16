import express from 'express'
import dotenv from 'dotenv'
dotenv.config()
const app = express()



app.listen(process.env.PORT,()=>{
    console.log(`backend server started on port ${process.env.PORT}`)
})