import { FaSearch } from 'react-icons/fa';

function SearchBar({ value, onChange, placeholder = 'Cari...' }) {
  return (
    <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
      <FaSearch className="h-4 w-4 text-slate-400" />
      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm text-slate-700 outline-none"
      />
    </label>
  );
}

export default SearchBar;
