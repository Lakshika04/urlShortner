import express from 'express'
import connectDb from './config/database.js';
import router from './routes/Url.route.js';


const app = express();

app.use(express.json());


//connect db

connectDb();

app.get("/",(req,res)=>{
    res.send("my server is running cutely")
})

app.use("/url",router)
app.listen (5000,()=>{
    console.log("server is running on port 5000")
})