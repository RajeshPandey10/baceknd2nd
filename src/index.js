import express from 'express'
import dotenv from 'dotenv'
import connectDB from './config/databaseconnection.js'
const app = express()
dotenv.config({})
const port = process.env.PORT
connectDB()
app.get("/health",(req,res)=>{
res.status(200).send({
    message:"your backend is running live"
})
})


app.listen(port,()=>{
    console.log(`server is running on the port ${port}`)
    console.log(`the url is : http://localhost:${port}`)
})