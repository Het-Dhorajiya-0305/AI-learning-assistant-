import dotenv from 'dotenv'
dotenv.config()

import express from 'express'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url';
import connectDB from './config/db.js'
import errorHandler from './middleware/errorhandler.js'
import authRoute from './routes/authRoute.js'

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

connectDB();

app.use(
    cors({
        origin: "*",
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
        credentials: true
    })
)

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/upload', express.static(path.join(__dirname, 'upload')));


app.use('/api/auth',authRoute);

app.use(errorHandler)

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    })
})


app.listen(process.env.PORT||4002,()=>{
    console.log(`Server is running on port ${process.env.PORT||4002}`);
})