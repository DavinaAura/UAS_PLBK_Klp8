import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputText from '../../components/atoms/InputText';
import Button from '../../components/atoms/Button';
import { createGroup } from '../../services/groupService';
import useToast from '../../hooks/useToast';
import { isRequired } from '../../utils/validators';

function CreateGroupPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [formValues, setFormValues] = useState({ name: '', description: '' });
  const [error, setError] = useState('');

  const handleChange = (event) => {
    setFormValues({ ...formValues, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!isRequired(formValues.name)) {
      setError('Nama grup wajib diisi.');
      return;
    }

    try {
      const newGroup = await createGroup({ name: formValues.name, description: formValues.description });
      showToast('Grup berhasil dibuat.', 'success');
      navigate(`/grup/${newGroup.id}`);
    } catch (error) {
      setError('Gagal membuat grup. Periksa koneksi backend.');
      showToast('Gagal membuat grup. Coba lagi.', 'danger');
    }
  };

  return (
    <section className="space-y-6">
      <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
        <h1 className="text-2xl font-semibold text-slate-900">Buat Grup Baru</h1>
        <p className="mt-2 text-slate-600">Tambahkan nama grup dan undang anggota untuk memulai pembagian tagihan.</p>
      </div>

      <form onSubmit={handleSubmit} className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200 space-y-4">
        <InputText label="Nama Grup" id="name" name="name" placeholder="Makan Siang Setelah Kuliah" value={formValues.name} onChange={handleChange} />

        <div>
          <label className="block text-sm font-medium text-slate-700" htmlFor="description">Deskripsi / Catatan</label>
          <textarea
            id="description"
            name="description"
            placeholder="Contoh: Grup makan siang, kos bersama, dan pembelian kebutuhan."
            rows="4"
            value={formValues.description}
            onChange={handleChange}
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-primary"
          />
        </div>

        {error && <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

        <Button type="submit" variant="primary">Simpan Grup</Button>
      </form>
    </section>
  );
}

export default CreateGroupPage;
