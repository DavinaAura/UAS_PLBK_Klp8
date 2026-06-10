from django.urls import path
from .views import BillDetailView, BillListCreateView, BillSummaryView

urlpatterns = [
    path('', BillListCreateView.as_view(), name='bill-list-create'),
    path('<int:pk>/summary/', BillSummaryView.as_view(), name='bill-summary'),
    path('<int:pk>/', BillDetailView.as_view(), name='bill-detail'),
]
