// components/admin/AdminLayout.tsx
import React, { useState, useEffect } from 'react';
import { useAdminStore } from '../../stores/adminStore';
import { useAuthStore } from '../../stores/authStore';
import { useNavigate } from 'react-router-dom';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const { selectedTab, setSelectedTab, currentUser } = useAdminStore();

  // ✅ Lấy theme từ localStorage nếu có
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem('admin-theme');
    return savedTheme === 'dark';
  });

  // ✅ Gắn / gỡ class dark cho <html>
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('admin-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('admin-theme', 'light');
    }
  }, [isDark]);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', permission: true },
    { id: 'users', label: 'Khách hàng', permission: currentUser?.permissions?.users.view !== false },
    { id: 'products', label: 'Sản phẩm', permission: currentUser?.permissions?.products.view !== false },
    { id: 'categories', label: 'Danh mục', permission: currentUser?.permissions?.categories.view !== false },
    { id: 'reviews', label: 'Đánh giá', permission: currentUser?.permissions?.reviews?.view !== false },
    { id: 'orders', label: 'Đơn hàng', permission: currentUser?.permissions?.orders.view !== false },
    { id: 'shipping', label: 'Đơn vị vận chuyển', permission: currentUser?.permissions?.shipping?.view !== false },
    { id: 'admins', label: 'Quyền Admin', permission: currentUser?.permissions?.settings.view !== false },
  ].filter(item => item.permission);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-slate-900 transition-colors duration-300">
      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 w-52 bg-white dark:bg-slate-800 border-r border-gray-200 dark:border-slate-700 z-10">
        <div className="p-4 border-b border-gray-200 dark:border-slate-700">
          <h2 className="text-base font-semibold text-gray-800 dark:text-white">Admin Panel</h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            Quản lý Ecommerce
          </p>
        </div>

        <nav className="p-3">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedTab(item.id)}
              className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-colors mb-1 ${
                selectedTab === item.id
                  ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-medium'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* ✅ Theme Toggle */}
        <div className="absolute bottom-16 left-0 right-0 p-3">
          <button
            onClick={() => setIsDark(prev => !prev)}
            className="
              w-full px-3 py-2 rounded-lg text-sm font-medium
              bg-gray-100 dark:bg-slate-700
              text-gray-900 dark:text-white
              border border-gray-300 dark:border-slate-600
              hover:bg-gray-200 dark:hover:bg-slate-600
              transition
            "
          >
            {isDark ? '🌞 Light Mode' : '🌙 Dark Mode'}
          </button>
        </div>

        {/* Thông tin admin + Logout */}
        {currentUser && (
          <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-full flex items-center justify-center text-xs font-medium">
                {currentUser.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-medium text-gray-900 dark:text-white truncate">
                  {currentUser.name}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Admin</div>
              </div>

              <div className="ml-2">
                <LogoutButton />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Nội dung chính */}
      <div className="ml-52 p-6 min-h-screen bg-gray-50 dark:bg-slate-900 transition-colors">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </div>
    </div>
  );
};

// Logout button
function LogoutButton() {
  const { logout } = useAuthStore();
  const navigate = useNavigate();

  const handle = () => {
    logout();
    navigate('/auth/login');
  };

  return (
    <button
      onClick={handle}
      title="Đăng xuất"
      className="
        p-2 rounded-md
        text-gray-600 dark:text-gray-300
        hover:text-red-600 hover:bg-gray-100 dark:hover:bg-slate-700
        transition-colors
      "
    >
      🔓
    </button>
  );
}
