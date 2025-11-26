"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
const items_routes_1 = require("./resources/items/items.routes");
dotenv_1.default.config();
const server = (0, express_1.default)();
const PORT = process.env.BACKEND_PORT || 3001;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/shopping-list';
// Middleware
server.use(express_1.default.json());
// Health Check
server.get('/', (req, res) => {
    res.status(200).json({
        'health-check': 'OK: top level api working',
    });
});
// Routes
server.use('/items', items_routes_1.ShoppingItemRouter);
// MongoDB Verbindung
mongoose_1.default.connect(MONGODB_URI)
    .then(() => console.log('Mit MongoDB verbunden'))
    .catch((error) => console.error('MongoDB Verbindungsfehler:', error));
server.listen(PORT, () => {
    console.log(`Server läuft auf Port ${PORT}`);
});
