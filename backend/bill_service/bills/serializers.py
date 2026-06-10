from rest_framework import serializers
from .models import Bill

class BillSerializer(serializers.ModelSerializer):
    class Meta:
        model = Bill
        fields = '__all__'

    def create(self, validated_data):
        items = validated_data.get('items', [])
        if not validated_data.get('amount') and items:
            total = sum(float(item.get('price', 0)) for item in items)
            validated_data['amount'] = total
        return super().create(validated_data)

    def validate(self, attrs):
        if 'items' in attrs and attrs['items']:
            if not isinstance(attrs['items'], list):
                raise serializers.ValidationError({'items': 'Harus berupa daftar item.'})
        return attrs
