import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';
import { authRouter } from './routes/auth.routes';
import mongoose from 'mongoose';
const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/deep_learn_db';

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRouter);

app.get('/health', (req, res) => {
    res.status(200).json({ message: 'Clean Architecture is running E-learning Api is running' });
});

mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log('Connected to MongoDB');
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Error connecting to MongoDB:', error);
    });

