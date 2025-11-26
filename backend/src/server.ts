import express, {Request, Response} from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import {ShoppingItemRouter} from "./resources/items/items.routes";

dotenv.config();

const server = express();
const PORT = process.env.BACKEND_PORT || 3001;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/shopping-list';

// Middleware
server.use(express.json());

// Health Check
server.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    'health-check': 'OK: top level api working',
  });
})

// Routes
server.use('/items', ShoppingItemRouter)

// MongoDB Verbindung
mongoose.connect(MONGODB_URI)
  .then(() => console.log('Mit MongoDB verbunden'))
  .catch((error) => console.error('MongoDB Verbindungsfehler:', error));

server.listen(PORT, () => {
  console.log(`Server läuft auf Port ${PORT}`);
});
