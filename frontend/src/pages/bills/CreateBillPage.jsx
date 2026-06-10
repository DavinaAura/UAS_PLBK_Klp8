import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Button from '../../components/atoms/Button';
import InputText from '../../components/atoms/InputText';
import Select from '../../components/atoms/Select';
import { createBill } from '../../services/billService';
import { getGroupById } from '../../services/groupService';
import Loader from '../../components/atoms/Loader';
import useToast from '../../hooks/useToast';

const defaultItem = { item_name: '', price: '', owner: '', shared: false };

function CreateBillPage() {
  const { groupId } = useParams();
  const navigate = useNavigate();
  const [group, setGroup] = useState(null);
  const [formValues, setFormValues] = useState({ title: '', items: [defaultItem] });
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    getGroupById(groupId)
      .then((data) => setGroup(data))
      .catch(() => {
        showToast('Gagal memuat grup. Periksa koneksi backend.', 'danger');
      })
      .finally(() => setLoading(false));
  }, [groupId, showToast]);

  const handleChange = (event) => {
    setFormValues({ ...formValues, [event.target.name]: event.target.value });
  };

  const handleItemChange = (index, field, value) => {
    const items = formValues.items.map((item, itemIndex) =>
      itemIndex === index ? { ...item, [field]: value } : item
    );
    setFormValues({ ...formValues, items });
  };

  const addItem = () => {
    setFormValues({ ...formValues, items: [...formValues.items, defaultItem] });
  };

  const removeItem = (index) => {
    const items = formValues.items.filter((_, itemIndex) => itemIndex !== index);
    setFormValues({ ...formValues, items });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await createBill({ group_id: groupId, ...formValues });
      showToast('Tagihan berhasil dibuat.', 'success');
      navigate(`/grup/${groupId}/tagihan/${response.id}`);
    } catch (error) {
      showToast('Gagal menyimpan tagihan. Periksa koneksi backend.', 'danger');
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (!group) {
    return (
      <section className="space-y-6">
        <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
          <h1 className="text-2xl font-semibold text-slate-900">Buat Tagihan</h1>
          <p className="mt-2 text-slate-600">Tidak dapat memuat grup. Periksa koneksi backend.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
        <h1 className="text-2xl font-semibold text-slate-900">Buat Tagihan</h1>
        <p className="mt-2 text-slate-600">Tambahkan item dan tandai siapa yang ikut membayar.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
        <InputText label="Judul Tagihan" id="title" name="title" placeholder="Tagihan Makan Siang" value={formValues.title} onChange={handleChange} />

        <div className="space-y-6">
          {formValues.items.map((item, index) => (
            <div key={index} className="rounded-3xl border border-slate-200 p-4">
              <div className="grid gap-4 md:grid-cols-3">
                <InputText label="Nama Item" id={`item_name_${index}`} name="item_name" placeholder="Burger" value={item.item_name} onChange={(event) => handleItemChange(index, 'item_name', event.target.value)} />
                <InputText label="Harga" id={`price_${index}`} name="price" placeholder="25000" value={item.price} onChange={(event) => handleItemChange(index, 'price', event.target.value)} />
                <Select
                  label="Pemilik Item"
                  id={`owner_${index}`}
                  name="owner"
                  value={item.owner}
                  onChange={(event) => handleItemChange(index, 'owner', event.target.value)}
                  options={[{ value: '', label: 'Pilih anggota' }, ...(group.members || []).map((name) => ({ value: name, label: name }))]}
                />
              </div>
              <div className="mt-4 flex items-center gap-3">
                <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                  <input type="checkbox" checked={item.shared} onChange={(event) => handleItemChange(index, 'shared', event.target.checked)} className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary" />
                  Tandai sebagai shared
                </label>
                {formValues.items.length > 1 && (
                  <button type="button" onClick={() => removeItem(index)} className="text-sm font-semibold text-red-600 hover:text-red-800">
                    Hapus Item
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <button type="button" onClick={addItem} className="inline-flex items-center rounded-2xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200">
          Tambah Item
        </button>

        <Button type="submit" variant="primary">Simpan Tagihan</Button>
      </form>
    </section>
  );
}

export default CreateBillPage;
