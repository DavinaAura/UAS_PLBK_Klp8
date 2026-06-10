from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Group
from .serializers import GroupSerializer

class GroupListCreateView(generics.ListCreateAPIView):
    queryset = Group.objects.all()
    serializer_class = GroupSerializer

class GroupDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Group.objects.all()
    serializer_class = GroupSerializer

class GroupDashboardView(APIView):
    def get(self, request):
        groups = Group.objects.all()
        total_groups = groups.count()
        total_bills = sum(group.active_bills for group in groups)
        total_expense = sum(group.total_amount for group in groups)
        pending_payments = sum(group.pending_payments for group in groups)

        data = {
            'totalGroups': total_groups,
            'totalBills': total_bills,
            'totalExpense': total_expense,
            'pendingPayments': pending_payments,
            'recentBills': [
                {
                    'id': group.id,
                    'title': group.name,
                    'amount': group.total_amount,
                    'members': len(group.members or []),
                    'status': 'aktif' if group.active_bills > 0 else 'lunas',
                }
                for group in groups[:3]
            ],
            'recentActivities': [
                'Anggota menambahkan tagihan baru',
                'Pembayaran baru ditandai lunas',
                'Grup berhasil dibuat',
            ],
        }
        return Response(data, status=status.HTTP_200_OK)
