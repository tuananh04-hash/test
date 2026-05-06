import React, { useState, useRef } from 'react';
import UserForm from './components/UserForm';
import UserList from './components/UserList';

function App() {
  // Dùng state hoặc ref để báo cho UserList biết cần tải lại dữ liệu
  const [refreshKey, setRefreshKey] = useState(0);

  const handleUserAdded = () => {
    setRefreshKey(oldKey => oldKey + 1); // Tăng key để UserList useEffect chạy lại
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-black text-blue-600 tracking-tight">
            USER MANAGEMENT
          </h1>
          <p className="text-gray-500 mt-2 font-medium">Hệ thống thực tập Fullstack Docker</p>
        </header>

        <main>
          {/* Form đăng ký */}
          <UserForm onUserAdded={handleUserAdded} />

          {/* Danh sách hiển thị */}
          <UserList key={refreshKey} />
        </main>
      </div>
    </div>
  );
}

export default App;