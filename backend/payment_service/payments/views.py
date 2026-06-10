from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Payment
from .serializers import PaymentSerializer

class PaymentListCreateView(generics.ListCreateAPIView):
    queryset = Payment.objects.all()
    serializer_class = PaymentSerializer

class PaymentDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Payment.objects.all()
    serializer_class = PaymentSerializer

class PaymentStatusUpdateView(APIView):
    def put(self, request, pk):
        payment = Payment.objects.filter(pk=pk).first()
        if payment is None:
            return Response({'detail': 'Payment tidak ditemukan.'}, status=status.HTTP_404_NOT_FOUND)

        status_value = request.data.get('status')
        if status_value:
            payment.status = status_value
            payment.save()
        return Response(PaymentSerializer(payment).data, status=status.HTTP_200_OK)
