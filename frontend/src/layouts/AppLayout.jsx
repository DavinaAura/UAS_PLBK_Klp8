import { Outlet } from 'react-router-dom';
import Sidebar from '../components/organisms/Sidebar';
import Navbar from '../components/organisms/Navbar';

function AppLayout() {
  return (
    <div className="min-h-screen bg-bg">
      <div className="lg:flex lg:min-h-screen">
        <Sidebar />
        <main className="flex-1 px-4 py-4 sm:px-6 lg:px-8">
          <Navbar />
          <div className="mt-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

export default AppLayout;
