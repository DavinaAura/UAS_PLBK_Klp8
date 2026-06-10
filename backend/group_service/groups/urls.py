from django.urls import path
from .views import GroupDashboardView, GroupDetailView, GroupListCreateView

urlpatterns = [
    path('', GroupListCreateView.as_view(), name='group-list-create'),
    path('dashboard/', GroupDashboardView.as_view(), name='group-dashboard'),
    path('<int:pk>/', GroupDetailView.as_view(), name='group-detail'),
]
