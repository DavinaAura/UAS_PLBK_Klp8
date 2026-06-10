import { formatCurrency } from '../utils/formatter';

export const mockProfile = {
  id: 1,
  full_name: 'Nama Pengguna',
  email: 'nama.pengguna@contoh.com',
};

export const mockGroups = [
  {
    id: 1,
    name: 'Makan Siang Setelah Kuliah',
    description: 'Grup untuk membagi tagihan makan setelah kuliah.',
    members: ['Alice', 'Bob', 'Charlie'],
    active_bills: 3,
    bills: [
      { id: 1, title: 'Tagihan Makan Siang', amount: 125000, members: 4, status: 'aktif' },
      { id: 3, title: 'Tagihan Kopi', amount: 50000, members: 3, status: 'lunas' },
    ],
  },
  {
    id: 2,
    name: 'Kos Bersama',
    description: 'Pembayaran kebutuhan kos dan tagihan bulanan.',
    members: ['Dina', 'Eka', 'Fajar'],
    active_bills: 5,
    bills: [
      { id: 2, title: 'Tagihan Belanja Bulanan', amount: 540000, members: 6, status: 'tertunda' },
    ],
  },
];

export const mockBills = [
  {
    id: 1,
    title: 'Tagihan Makan Siang',
    amount: 125000,
    members: 4,
    status: 'aktif',
  },
  {
    id: 2,
    title: 'Tagihan Belanja Bulanan',
    amount: 540000,
    members: 6,
    status: 'tertunda',
  },
];

export const mockBillSummaries = {
  1: {
    id: 1,
    title: 'Tagihan Makan Siang',
    total: 125000,
    pending: 2,
    breakdown: [
      { name: 'Alice', amount: 45000, percentage: 45 },
      { name: 'Bob', amount: 37500, percentage: 30 },
      { name: 'Charlie', amount: 30000, percentage: 25 },
    ],
  },
  2: {
    id: 2,
    title: 'Tagihan Belanja Bulanan',
    total: 540000,
    pending: 1,
    breakdown: [
      { name: 'Dina', amount: 180000, percentage: 33 },
      { name: 'Eka', amount: 180000, percentage: 33 },
      { name: 'Fajar', amount: 180000, percentage: 34 },
    ],
  },
};

export const mockPayments = [
  {
    id: 1,
    title: 'Tagihan Makan Siang',
    amount: 125000,
    status: 'Tertunda',
  },
  {
    id: 2,
    title: 'Tagihan Belanja Bulanan',
    amount: 540000,
    status: 'Lunas',
  },
];

export const mockDashboard = {
  totalGroups: mockGroups.length,
  totalBills: mockBills.length,
  totalExpense: mockBills.reduce((sum, item) => sum + item.amount, 0),
  pendingPayments: mockPayments.filter((payment) => payment.status === 'Tertunda').length,
  recentBills: mockBills,
  recentActivities: [
    'Alice menambahkan item kopi',
    'Bob mengundang anggota baru ke grup',
    'Charlie menandai pembelian sebagai shared',
  ],
};

export function formatBillAmount(amount) {
  return formatCurrency(amount);
}
