from rest_framework import serializers
from .models import Group

class GroupSerializer(serializers.ModelSerializer):
    class Meta:
        model = Group
        fields = ['id', 'name', 'description', 'members', 'bills', 'active_bills', 'total_amount', 'pending_payments', 'created_at']
