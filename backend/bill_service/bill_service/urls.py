from django.urls import include, path

urlpatterns = [
    path('api/bills/', include('bills.urls')),
]
