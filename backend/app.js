import express from "express";
const app=express();
import { PORT } from './config.js';
import connectDB from "./dbConnect.js";
import booksRoute from './routes/booksRoute.js';
import cors from 'cors';

app.use(express.json());
app.use(express.urlencoded({extended:true}));

//middleware to handle cors policy
// app.use(cors({
//     origin:'http://localhost3000',
//     methods:['GET','POST','PUT','DELETE'],
//     allowedHeaders:['content-type'],
// }))
app.use(cors());


connectDB();

app.get("/",(req,res)=>{
    res.send("Hello database");
})

app.use("/books",booksRoute);

app.listen(PORT,()=>{
    console.log(`App is listening to port : ${PORT}`);
})