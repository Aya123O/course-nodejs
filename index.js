import express from 'express';
import coursesRoute from './routes/courses.route.js';
import dotenv from 'dotenv';
import asyncWrapper from './middleware/asyncWrapper.js';
import { ERROR } from './utils/httpStatusText.js';
import usersRoute from './routes/users.route.js';
import { fileURLToPath } from 'url';
import path from 'path';
dotenv.config();
// import { MongoClient } from 'mongodb';
import mongoose, { Mongoose } from 'mongoose';
const app = express();
const port =3000;
const url = process.env.MONGO_URL;
mongoose.connect(url).then(()=>{
    console.log("Connected to MongoDB using Mongoose");
})
/************************************************************************************************************************** */
// const client = new MongoClient(url);
// async function main() {
// await client.connect();
// console.log("Connected to MongoDB");
// const db = client.db("codezone");
// const coursesCollection = db.collection("courses");
// await coursesCollection.insertOne({name:"Learning React",price:299});
// const data=await coursesCollection.find().toArray();
// // You can perform database operations here using coursesCollection
// console.log("==============Data==================",data);

// }
// main();
/************************************************************************************************************************** */

//Middleware to parse JSON request body
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(express.json());
app.use('/api/courses',coursesRoute);
app.use('/api/users',usersRoute);

app.use((req, res) => {
    res.status(404).json({
        status: 'fail',
        data: { message: `Can't find ${req.originalUrl} on this server` }
    });
});
app.use((err, req, res, next) => {
    res.json({status:err.statusText,message: err.message,code:err.statusCode,data:null});
});
app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
})