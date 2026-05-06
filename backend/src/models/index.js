const User = require('./userModel');

// Sync models với database
const syncModels = async () => {
    try {
        await User.sync({ alter: false });
        console.log('✅ Tất cả models đã được sync với database');
    } catch (error) {
        console.error('❌ Lỗi sync models:', error);
    }
};

module.exports = {
    User,
    syncModels
};
