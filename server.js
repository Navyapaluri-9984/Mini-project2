const express=require("express");
const mongoose=require("mongoose");
const cors=require("cors");
require("dotenv").config();

const app=express();

app.use(cors());
app.use(express.json());

app.use("/api/auth",require("./routes/authRoutes"));
app.use("/api/tasks",require("./routes/taskRoutes"));

mongoose.connect(process.env.MONGO_URL)
.then(()=>{
console.log("MongoDB Connected");
app.listen(process.env.PORT,()=>{
console.log("Server running 5000");
});
})
.catch(err=>console.log(err));