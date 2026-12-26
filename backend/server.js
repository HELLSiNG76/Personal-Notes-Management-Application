const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const noteRoutes = require('./routes/noteRoutes');
require('dotenv').config();


const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/notes',noteRoutes);


const PORT = process.env.PORT;

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("MongoDB connected successfully");

    app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
});
})
.catch((err)=>{
    console.error("MongoDB connection error:", err);
});


app.get('/',(req,res)=>{
    res.send('Hello from the backend');
})