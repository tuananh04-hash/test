import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { User, Trash2, RefreshCw } from 'lucide-react';

const UserList = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState(null);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const response = await api.get('/users');
            // Giả sử backend trả về { success: true, data: [...] }
            setUsers(response.data.data || []);
        } catch (error) {
            console.error("Lỗi lấy dữ liệu:", error);
            alert("Lỗi: " + (error.response?.data?.message || "Không thể tải danh sách"));
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Bạn chắc chắn muốn xóa người dùng này?')) {
            setDeleting(id);
            try {
                await api.delete(`/users/${id}`);
                alert("Xóa thành công!");
                fetchUsers(); // Tải lại danh sách
            } catch (error) {
                console.error("Lỗi xóa:", error);
                alert("Lỗi: " + (error.response?.data?.message || "Không thể xóa"));
            } finally {
                setDeleting(null);
            }
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    if (loading) return <div className="flex justify-center p-10"><RefreshCw className="animate-spin" /></div>;

    return (
        <div className="p-4 border rounded-lg bg-white shadow-sm">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                    <User size={20} /> Danh sách người dùng ({users.length})
                </h2>
                <button 
                    onClick={fetchUsers}
                    className="text-blue-600 hover:text-blue-800 flex items-center gap-1"
                >
                    <RefreshCw size={18} /> Tải lại
                </button>
            </div>
            <div className="space-y-2">
                {users.length === 0 ? (
                    <p className="text-gray-500">Chưa có người dùng nào.</p>
                ) : (
                    users.map(user => (
                        <div key={user.id} className="flex justify-between items-center p-3 bg-gray-50 rounded hover:bg-gray-100 transition">
                            <div>
                                <p className="font-medium">{user.name}</p>
                                <p className="text-sm text-gray-600">{user.email}</p>
                            </div>
                            <button 
                                onClick={() => handleDelete(user.id)}
                                disabled={deleting === user.id}
                                className="text-red-500 hover:text-red-700 disabled:opacity-50"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default UserList;