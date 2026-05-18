import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

const app = express();

/*GLOBAL MIDDLEWARE */
app.use(express.json());
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    credentials: true,
}));

app.use(morgan('dev'));