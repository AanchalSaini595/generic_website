const express = require('express');
const mongoose = require('mongoose');
const workoutRouter = require('./routes/workouts');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use('/api/workouts', workoutRouter);

mongoose.connect(process.env.MONG_URI)
    .then(() => {
        console.log('Connected to DB');
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch(err => {
        console.error('Error connecting to DB:', err);
    });
