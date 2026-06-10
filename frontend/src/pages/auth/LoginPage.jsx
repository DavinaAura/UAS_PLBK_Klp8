import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import InputText from '../../components/atoms/InputText';
import Button from '../../components/atoms/Button';
import useAuth from '../../hooks/useAuth';
import useToast from '../../hooks/useToast';
import { isRequired, isValidEmail } from '../../utils/validators';

function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { showToast } = useToast();
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    setCredentials({ ...credentials, [event.target.name]: event.target.value });
  };

  const getErrorMessage = (error) => {
    if (!error) return 'Gagal masuk. Periksa koneksi atau kredensial.';
    if (typeof error === 'string') return error;
    if (error.data?.detail) return error.data.detail;
    if (error.data?.message) return error.data.message;
    if (error.message) return error.message;
    return 'Gagal masuk. Periksa koneksi atau kredensial.';
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!isRequired(credentials.email) || !isRequired(credentials.password)) {
      setError('Semua kolom wajib diisi.');
      return;
    }

    if (!isValidEmail(credentials.email)) {
      setError('Masukkan email yang valid.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await login(credentials);
      if (response?.access || response?.id) {
        showToast('Berhasil masuk. Selamat datang!', 'success');
        navigate('/dashboard');
      } else {
        const message = getErrorMessage(response);
        setError(message || 'Gagal masuk. Cek kembali email dan kata sandi.');
        showToast('Gagal masuk. Silakan coba kembali.', 'danger');
      }
    } catch (error) {
      const message = getErrorMessage(error);
      setError(message);
      showToast('Gagal masuk. Silakan coba kembali.', 'danger');
      console.error('Login error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-semibold text-slate-900">Masuk</h2>
        <p className="mt-2 text-slate-500">Masuk untuk mengelola grup dan tagihan bersama.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-slate-200 bg-slate-50 p-6">
        <InputText label="Email" id="email" name="email" type="email" placeholder="email@contoh.com" value={credentials.email} onChange={handleChange} />

        <InputText label="Kata Sandi" id="password" name="password" type="password" placeholder="Masukkan kata sandi" value={credentials.password} onChange={handleChange} />

        <div className="flex items-center justify-between text-sm text-slate-600">
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary" />
            Ingat saya
          </label>
          <button type="button" className="text-primary hover:text-slate-900">Lupa kata sandi?</button>
        </div>

        {error && <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

        <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Sedang masuk...' : 'Masuk'}
        </Button>
      </form>

      <div className="space-y-3 text-center text-slate-600">
        <p>Belum punya akun?</p>
        <Link to="/daftar" className="inline-flex w-full items-center justify-center rounded-2xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 md:inline-flex md:w-auto">
          Daftar Sekarang
        </Link>
      </div>
    </div>
  );
}

export default LoginPage;
