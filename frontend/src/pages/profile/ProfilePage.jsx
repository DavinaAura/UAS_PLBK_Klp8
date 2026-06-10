import { useEffect, useState } from 'react';
import { getProfile } from '../../services/authService';
import Loader from '../../components/atoms/Loader';

function ProfilePage() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    getProfile().then(setProfile);
  }, []);

  if (!profile) {
    return <Loader />;
  }

  return (
    <section className="space-y-6">
      <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
        <h1 className="text-2xl font-semibold text-slate-900">Profil</h1>
        <p className="mt-2 text-slate-600">Perbarui data pribadi dan informasi akun Anda.</p>
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
        <div className="space-y-4 text-slate-700">
          <div>
            <p className="text-sm text-slate-500">Nama Lengkap</p>
            <p className="mt-2 font-medium">{profile.full_name}</p>
          </div>
          <div>
            <p className="text-sm text-slate-500">Email</p>
            <p className="mt-2 font-medium">{profile.email}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProfilePage;
