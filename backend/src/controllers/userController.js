const asyncHandler = require('../utils/asyncHandler');
const { User } = require('../models'); // Đúng - import từ models/index.js

const userController = {
    // 1. Lấy danh sách tất cả người dùng
    getAllUsers: asyncHandler(async (req, res) => {
        const users = await User.findAll({
            order: [['createdAt', 'DESC']] // Hiện người mới nhất lên đầu
        });
        res.json({ 
            success: true, 
            message: "Lấy danh sách thành công",
            data: users 
        });
    }),

    // 2. Tạo người dùng mới (Dùng cho Form đăng ký)
    createUser: asyncHandler(async (req, res) => {
        const { name, email } = req.body;

        // Kiểm tra dữ liệu đầu vào cơ bản
        if (!name || !email) {
            return res.status(400).json({ 
                success: false, 
                message: "Vui lòng nhập đầy đủ tên và email" 
            });
        }

        // Tạo user trong Database
        const newUser = await User.create({ name, email });

        res.status(201).json({ 
            success: true, 
            message: "Đăng ký thành viên thành công",
            data: newUser 
        });
    }),

    // 3. Lấy chi tiết 1 người dùng
    getUserById: asyncHandler(async (req, res) => {
        const user = await User.findByPk(req.params.id);
        if (!user) {
            return res.status(404).json({ success: false, message: "Không tìm thấy người dùng" });
        }
        res.json({ success: true, data: user });
    }),

    // 4. Cập nhật thông tin
    updateUser: asyncHandler(async (req, res) => {
        const { name, email } = req.body;
        const user = await User.findByPk(req.params.id);
        
        if (!user) {
            return res.status(404).json({ success: false, message: "Không tìm thấy người dùng" });
        }

        await user.update({ name, email });
        res.json({ success: true, message: "Cập nhật thành công", data: user });
    }),

    // 5. Xóa người dùng
    deleteUser: asyncHandler(async (req, res) => {
        const user = await User.findByPk(req.params.id);
        if (!user) {
            return res.status(404).json({ success: false, message: "Không tìm thấy người dùng" });
        }

        await user.destroy();
        res.json({ success: true, message: "Đã xóa người dùng" });
    }),
};

module.exports = userController;