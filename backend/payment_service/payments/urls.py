from django.urls import path
from .views import PaymentDetailView, PaymentListCreateView, PaymentStatusUpdateView

urlpatterns = [
    path('', PaymentListCreateView.as_view(), name='payment-list-create'),
    path('<int:pk>/status/', PaymentStatusUpdateView.as_view(), name='payment-status-update'),
    path('<int:pk>/', PaymentDetailView.as_view(), name='payment-detail'),
]
