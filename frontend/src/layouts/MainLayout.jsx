import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  School,
  Users,
  Banknote,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const SidebarItem = ({ to, icon: Icon, children }) => (
  <NavLink
    to={to}
    className={({ isActive }) => cn(
      "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
      isActive
        ? "bg-blue-700 text-white shadow-md"
        : "text-blue-100 hover:bg-blue-700/50 hover:text-white"
    )}
  >
    <Icon size={20} />
    <span className="font-medium">{children}</span>
  </NavLink>
);

const Sidebar = ({ isOpen, toggleSidebar, role }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-blue-900 text-white transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex flex-col h-full p-6">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl font-bold tracking-tight">Holeta SMS</h2>
            <button onClick={toggleSidebar} className="lg:hidden text-white">
              <X size={24} />
            </button>
          </div>

          <nav className="flex-1 space-y-2">
            <SidebarItem to="/dashboard" icon={LayoutDashboard}>Dashboard</SidebarItem>

            {role === 'ministry_admin' && (
              <SidebarItem to="/schools" icon={School}>Schools</SidebarItem>
            )}

            {role === 'school_director' && (
              <>
                <SidebarItem to="/teachers" icon={Users}>Teachers</SidebarItem>
                <SidebarItem to="/salaries" icon={Banknote}>Salaries</SidebarItem>
              </>
            )}
          </nav>

          <div className="pt-6 border-t border-blue-800">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-red-200 hover:bg-red-900/30 hover:text-red-100 transition-colors"
            >
              <LogOut size={20} />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

const Header = ({ toggleSidebar, user }) => (
  <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-30">
    <button onClick={toggleSidebar} className="lg:hidden text-gray-600">
      <Menu size={24} />
    </button>

    <div className="flex items-center gap-4 ml-auto">
      <div className="text-right hidden sm:block">
        <p className="text-sm font-semibold text-gray-900">{user?.full_name}</p>
        <p className="text-xs text-gray-500 capitalize">{user?.role?.replace('_', ' ')}</p>
      </div>
      <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
        {user?.full_name?.charAt(0) || 'U'}
      </div>
    </div>
  </header>
);

const MainLayout = ({ children, user }) => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar
        isOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        role={user?.role}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <Header toggleSidebar={toggleSidebar} user={user} />
        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
