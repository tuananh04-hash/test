const { User } = require('../models');

const userService = {
    findAll: async () => await User.findAll({ order: [['createdAt', 'DESC']] }),

    findById: async (id) => {
        const user = await User.findByPk(id);
        if (!user) {
            const error = new Error(`Không tìm thấy người dùng ID #${id}`);
            error.statusCode = 404;
            throw error;
        }
        return user;
    },

    create: async (data) => await User.create({
        name: data.name.trim(),
        email: data.email.toLowerCase()
    }),

    update: async (id, data) => {
        const user = await userService.findById(id);
        if (data.name) user.name = data.name.trim();
        if (data.email) user.email = data.email.toLowerCase();
        return await user.save();
    },

    delete: async (id) => {
        const user = await userService.findById(id);
        await user.destroy();
        return true;
    }
};
module.exports = userService;