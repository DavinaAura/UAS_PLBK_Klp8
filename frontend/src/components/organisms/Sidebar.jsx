import { NavLink } from 'react-router-dom';
import { FaHome, FaUsers, FaFileInvoiceDollar, FaWallet, FaUserCircle } from 'react-icons/fa';

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: FaHome },
  { label: 'Grup', path: '/grup', icon: FaUsers },
  { label: 'Tagihan', path: '/tagihan', icon: FaFileInvoiceDollar },
  { label: 'Pembayaran', path: '/pembayaran', icon: FaWallet },
  { label: 'Profil', path: '/profil', icon: FaUserCircle },
];

function Sidebar() {
  return (
    <aside className="hidden w-72 shrink-0 border-r border-slate-200 bg-white px-6 py-8 lg:block">
      <div className="mb-10">
        <h1 className="text-2xl font-semibold text-slate-900">SplitBill Smart</h1>
        <p className="mt-2 text-sm text-slate-500">Kelola pengeluaran kelompok secara adil.</p>
      </div>
      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                  isActive ? 'bg-primary text-white' : 'text-slate-700 hover:bg-slate-100'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
