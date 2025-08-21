const express = require('express');
const bodyParser= require('body-parser');
const connectToDB = require('./config/db')

const app = express();

// Middleware 
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}));

// connect mongoDB 
connectToDB()

// Routes 
const authRoutes = require('./routes/authRoutes')
app.use('/api/auth',authRoutes)

// Start server
const port = 3000;
app.listen( port , ()=>{
    console.log(`Server running on port ${port}`);
})
