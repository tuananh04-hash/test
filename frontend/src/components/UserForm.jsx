import React, { useState } from 'react';
import api from '../api/axios';
import { UserPlus, Loader2 } from 'lucide-react';

const UserForm = ({ onUserAdded }) => {
    const [formData, setFormData] = useState({ name: '', email: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            // Gửi dữ liệu lên Backend
            await api.post('/users', formData);
            alert("Đăng ký thành công!");
            setFormData({ name: '', email: '' }); // Xóa form sau khi xong
            onUserAdded(); // Gọi hàm tải lại danh sách
        } catch (error) {
            console.error("Lỗi đăng ký:", error);
            alert("Lỗi: " + (error.response?.data?.message || "Không thể đăng ký"));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md mb-8 border-t-4 border-blue-500">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <UserPlus className="text-blue-500" /> Đăng ký thành viên mới
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Họ và tên</label>
                    <input
                        type="text"
                        required
                        className="mt-1 block w-full border border-gray-300 rounded-md p-2 shadow-sm focus:ring-blue-500 focus:border-blue-500"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Nguyễn Văn A"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Email</label>
                    <input
                        type="email"
                        required
                        className="mt-1 block w-full border border-gray-300 rounded-md p-2 shadow-sm focus:ring-blue-500 focus:border-blue-500"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="a@gmail.com"
                    />
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 transition flex justify-center items-center gap-2"
                >
                    {loading ? <Loader2 className="animate-spin" size={20} /> : "Đăng ký ngay"}
                </button>
            </form>
        </div>
    );
};

export default UserForm;