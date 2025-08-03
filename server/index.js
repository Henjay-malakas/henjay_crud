const express = require('express');
const cors = require('cors');
const app = express();
const userRoutes = require('./routes'); // <- This is routes.js

app.use(cors());
app.use(express.json());
app.use('/3b_crud', userRoutes); // Now this uses correct router

app.listen(5000, () => console.log('SERVER is Running on Port 5000'));