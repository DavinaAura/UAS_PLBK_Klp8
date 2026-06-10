import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import InputText from '../../components/atoms/InputText';
import Button from '../../components/atoms/Button';
import { register } from '../../services/authService';
import useToast from '../../hooks/useToast';
import { isValidEmail, isRequired } from '../../utils/validators';

function RegisterPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [formValues, setFormValues] = useState({ full_name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    setFormValues({ ...formValues, [event.target.name]: event.target.value });
  };

  const getErrorMessage = (error) => {
    if (!error) return 'Gagal mendaftar. Periksa koneksi atau data yang dimasukkan.';
    if (typeof error === 'string') return error;
    if (error.data?.detail) return error.data.detail;
    if (error.data?.message) return error.data.message;
    if (error.message) return error.message;
    return 'Gagal mendaftar. Periksa koneksi atau data yang dimasukkan.';
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!isRequired(formValues.full_name) || !isRequired(formValues.email) || !isRequired(formValues.password) || !isRequired(formValues.confirmPassword)) {
      setError('Semua kolom wajib diisi.');
      return;
    }

    if (!isValidEmail(formValues.email)) {
      setError('Masukkan email yang valid.');
      return;
    }

    if (formValues.password !== formValues.confirmPassword) {
      setError('Password dan konfirmasi harus sama.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await register({
        full_name: formValues.full_name,
        email: formValues.email,
        username: formValues.email,
        password: formValues.password,
      });

      if (response?.id) {
        showToast('Pendaftaran berhasil. Silakan masuk untuk melanjutkan.', 'success');
        navigate('/masuk');
      } else {
        const message = getErrorMessage(response);
        setError(message || 'Pendaftaran gagal. Coba lagi nanti.');
        showToast('Pendaftaran gagal. Silakan coba lagi.', 'danger');
      }
    } catch (error) {
      const message = getErrorMessage(error);
      setError(message);
      showToast('Pendaftaran gagal. Silakan coba lagi.', 'danger');
      console.error('Register error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-semibold text-slate-900">Daftar</h2>
        <p className="mt-2 text-slate-500">Buat akun baru dan mulai bagi tagihan kelompok dengan mudah.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-slate-200 bg-slate-50 p-6">
        <InputText label="Nama Lengkap" id="full_name" name="full_name" type="text" placeholder="Nama lengkap" value={formValues.full_name} onChange={handleChange} />
        <InputText label="Email" id="email" name="email" type="email" placeholder="email@contoh.com" value={formValues.email} onChange={handleChange} />
        <InputText label="Kata Sandi" id="password" name="password" type="password" placeholder="Masukkan kata sandi" value={formValues.password} onChange={handleChange} />
        <InputText label="Konfirmasi Kata Sandi" id="confirmPassword" name="confirmPassword" type="password" placeholder="Ulangi kata sandi" value={formValues.confirmPassword} onChange={handleChange} />

        {error && <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

        <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Sedang mendaftar...' : 'Daftar'}
        </Button>
      </form>

      <div className="space-y-3 text-center text-slate-600">
        <p>Sudah punya akun?</p>
        <Link to="/masuk" className="inline-flex w-full items-center justify-center rounded-2xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 md:inline-flex md:w-auto">
          Masuk
        </Link>
      </div>
    </div>
  );
}

export default RegisterPage;
