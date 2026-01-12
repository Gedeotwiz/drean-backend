import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import router from "./routes/userRouter.js"

dotenv.config()

// config app
const app = express()
app.use("/pi/v1",router)

// declaretion of variable
const port = process.env.PORT
const db = process.env.DATABASE_URL

// config server    
app.listen(port,()=>{
    console.log(`Server running on ${port}`)
})

// connect databasen
mongoose.connect(db).then(()=>{
    console.log('Database running successfuly!!!')
}).catch((err)=>{
    console.log(`Error is : ${err}`)
})
