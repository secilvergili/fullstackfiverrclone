import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();


const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.send("Hello World!");
});
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
mongoose.connect('mongodb://localhost:27017')

    .then(() => {
        console.log('MongoDB connected');
    })
    .catch((err) => {
        console.error('MongoDB connection error:', err);
    });
app.use(express.json());

