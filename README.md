# SplitBill Smart

Proyek ini terdiri dari frontend React/Vite dan beberapa backend Django microservice.

## Arsitektur

- `frontend/` - React + Vite + Tailwind UI
- `backend/user_service/` - Django auth service
- `backend/group_service/` - Django group management service
- `backend/bill_service/` - Django bill management service
- `backend/payment_service/` - Django payment service

## Instalasi

1. Pasang dependency backend:

```powershell
C:/Users/Hp/AppData/Local/Programs/Python/Python312/python.exe -m pip install -r backend/requirements.txt
```

2. Buat migrasi dan terapkan untuk setiap service:

```powershell
cd backend/user_service
C:/Users/Hp/AppData/Local/Programs/Python/Python312/python.exe manage.py makemigrations
C:/Users/Hp/AppData/Local/Programs/Python/Python312/python.exe manage.py migrate

cd ..\group_service
C:/Users/Hp/AppData/Local/Programs/Python/Python312/python.exe manage.py makemigrations
C:/Users/Hp/AppData/Local/Programs/Python/Python312/python.exe manage.py migrate

cd ..\bill_service
C:/Users/Hp/AppData/Local/Programs/Python/Python312/python.exe manage.py makemigrations
C:/Users/Hp/AppData/Local/Programs/Python/Python312/python.exe manage.py migrate

cd ..\payment_service
C:/Users/Hp/AppData/Local/Programs/Python/Python312/python.exe manage.py makemigrations
C:/Users/Hp/AppData/Local/Programs/Python/Python312/python.exe manage.py migrate
```

3. Pasang dependency frontend (dijalankan di folder `frontend/`):

```powershell
cd frontend
npm install
```

## Menjalankan Service

Jalankan setiap backend service pada port berbeda:

- `backend/user_service` pada port `8000`
- `backend/group_service` pada port `8001`
- `backend/bill_service` pada port `8002`
- `backend/payment_service` pada port `8003`
- `backend/gateway_service` pada port `8004`

Contoh untuk setiap service:

```powershell
cd backend\user_service
C:/Users/Hp/AppData/Local/Programs/Python/Python312/python.exe manage.py runserver 8000
```

Atau jalankan gateway service setelah service-service siap:

```powershell
cd backend\gateway_service
C:/Users/Hp/AppData/Local/Programs/Python/Python312/python.exe -m uvicorn main:app --host 0.0.0.0 --port 8004
```

Lalu jalankan frontend:

```powershell
cd frontend
npm run dev
```

## Konfigurasi Frontend

Frontend telah dikonfigurasi di `frontend/.env` untuk mengarah ke microservice:

- `VITE_API_AUTH_URL=http://localhost:8000/api/auth`
- `VITE_API_GROUP_URL=http://localhost:8001/api/groups`
- `VITE_API_BILL_URL=http://localhost:8002/api/bills`
- `VITE_API_PAYMENT_URL=http://localhost:8003/api/payments`

## Catatan

- `frontend/src/pages/groups/GroupDetailPage.jsx` sekarang mengambil data bills berdasarkan `group_id`.
- `backend/bill_service/bills/views.py` mendukung filter `group_id`.
- `backend/user_service/accounts/serializers.py` menyet `username` dari `email` bila belum diajukan.

## Menjalankan Semua Service

Gunakan skrip PowerShell berikut dari root proyek:

```powershell
.\run-backend-services.ps1
```

Lalu jalankan frontend di terminal baru:

```powershell
cd frontend
npm run dev
```

Untuk menghentikan backend yang berjalan:

```powershell
.\stop-backend-services.ps1
```
