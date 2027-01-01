from rest_framework import serializers
from .models import MaintenanceRequest, MaintenanceWork

class MaintenanceRequestSerializer(serializers.ModelSerializer):
    requester = serializers.StringRelatedField(read_only=True)
    apartment = serializers.StringRelatedField(read_only=True)

    class Meta:
        model = MaintenanceRequest
        fields = [
            'id', 'title', 'description', 'requester',
            'apartment', 'status', 'created_at', 'updated_at'
        ]
        read_only_fields = ['status', 'created_at', 'updated_at']


class MaintenanceWorkSerializer(serializers.ModelSerializer):
    class Meta:
        model = MaintenanceWork
        fields = [
            'id', 'title', 'description', 'request', 'estate',
            'contractor', 'start_date', 'end_date', 'status',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['created_at', 'updated_at']
