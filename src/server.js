import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import authRoutes from './routes/auth.js';

import userRoutes from './routes/users.js';

import path from 'path';
import { fileURLToPath } from 'url';


dotenv.config();
const app = express();
//FrontEnd start



const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve static files for simple UI
app.use(express.static(path.join(__dirname, '../public')));


//FrontEnd End

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.get('/health', (req, res) => 
    res.json({ 
            status: 'ok', 
            time: new Date().toISOString()
         }));
await connectDB();
app.use('/api/auth', authRoutes);

app.use('/api/users', userRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`\n Server running on port http://localhost:${PORT} 
    \n Check the app health http://localhost:${PORT}/health`));