require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB } = require('./config/db');
const { syncModels } = require('./models');
const userRoutes = require('./router/userRoutes');
const errorMiddleware = require('./utils/errorMiddleware');

const app = express();
app.use(cors());
app.use(express.json());

const startServer = async () => {
    try {
        await connectDB();
        await syncModels();
    } catch (error) {
        console.error('Lỗi khởi động server:', error);
        process.exit(1);
    }
};

startServer();

app.use('/api/users', userRoutes);

// Xử lý 404
app.use((req, res, next) => {
    const error = new Error('Đường dẫn không tồn tại');
    error.statusCode = 404;
    next(error);
});

app.use(errorMiddleware); // Luôn để ở cuối cùng

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Backend running on port ${PORT}`));