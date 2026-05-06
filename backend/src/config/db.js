const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
    process.env.DB_NAME || 'user_management',
    process.env.DB_USER || 'root',
    process.env.DB_PASSWORD || 'password123',
    {
        host: process.env.DB_HOST || 'db',
        dialect: 'mysql',
        logging: false,
        // Thêm cấu hình retry (thử lại)
        retry: {
            match: [
                /SequelizeConnectionError/,
                /SequelizeConnectionRefusedError/,
                /SequelizeHostNotFoundError/,
                /SequelizeHostNotReachableError/,
                /SequelizeInvalidConnectionError/,
                /SequelizeConnectionTimedOutError/
            ],
            max: 5 // Thử lại tối đa 5 lần
        }
    }
);

const connectDB = async () => {
    let connected = false;
    while (!connected) {
        try {
            await sequelize.authenticate();
            console.log('✅ Kết nối MySQL thành công!');
            connected = true;
        } catch (error) {
            console.error('❌ Database chưa sẵn sàng, đang thử lại sau 5 giây...');
            await new Promise(resolve => setTimeout(resolve, 5000)); // Đợi 5 giây
        }
    }
};

module.exports = { sequelize, connectDB };