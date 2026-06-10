from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Bill
from .serializers import BillSerializer

class BillListCreateView(generics.ListCreateAPIView):
    serializer_class = BillSerializer

    def get_queryset(self):
        queryset = Bill.objects.all()
        group_id = self.request.query_params.get('group_id')
        if group_id is not None:
            queryset = queryset.filter(group_id=group_id)
        return queryset

class BillDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Bill.objects.all()
    serializer_class = BillSerializer

class BillSummaryView(APIView):
    def get(self, request, pk):
        bill = Bill.objects.filter(pk=pk).first()
        if bill is None:
            return Response({'detail': 'Bill tidak ditemukan.'}, status=status.HTTP_404_NOT_FOUND)

        items = bill.items or []
        total_amount = float(bill.amount)
        if not total_amount and items:
            total_amount = sum(float(item.get('price', 0)) for item in items)

        breakdown = []
        if items:
            unique_owners = {}
            for item in items:
                owner = item.get('owner') or 'Pengguna'
                price = float(item.get('price', 0))
                unique_owners[owner] = unique_owners.get(owner, 0) + price
            total = sum(unique_owners.values())
            for name, amount in unique_owners.items():
                percent = int((amount / total) * 100) if total else 0
                breakdown.append({'name': name, 'amount': amount, 'percentage': percent})
        else:
            breakdown = [
                {'name': 'Pengguna', 'amount': total_amount * 0.4, 'percentage': 40},
                {'name': 'Teman 1', 'amount': total_amount * 0.3, 'percentage': 30},
                {'name': 'Teman 2', 'amount': total_amount * 0.3, 'percentage': 30},
            ]

        data = {
            'id': bill.id,
            'title': bill.title,
            'total': total_amount,
            'pending': 1,
            'breakdown': breakdown,
        }
        return Response(data, status=status.HTTP_200_OK)
