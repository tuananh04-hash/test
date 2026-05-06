const errorMiddleware = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        success: false,
        message: err.message || 'Lỗi hệ thống!',
        // Chỉ hiện stack lỗi khi đang ở môi trường phát triển
        stack: process.env.NODE_ENV === 'development' ? err.stack : null
    });
};

module.exports = errorMiddleware;