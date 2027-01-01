from rest_framework import viewsets, permissions
from .models import MaintenanceRequest, MaintenanceWork
from .serializers import MaintenanceRequestSerializer, MaintenanceWorkSerializer

from accounts.permissions import IsOwnerOrSupervisor

class MaintenanceRequestViewSet(viewsets.ModelViewSet):
    queryset = MaintenanceRequest.objects.all()
    serializer_class = MaintenanceRequestSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwnerOrSupervisor]

    def get_queryset(self):
        user = self.request.user
        if user.is_staff or user.role in ['ADMIN', 'SUPERVISOR', 'SUPER_ADMIN']:
            if user.estate:
                return MaintenanceRequest.objects.filter(apartment__estate=user.estate)
            return MaintenanceRequest.objects.all()
        return MaintenanceRequest.objects.filter(requester=user)

    def perform_create(self, serializer):
        serializer.save(requester=self.request.user)


class MaintenanceWorkViewSet(viewsets.ModelViewSet):
    queryset = MaintenanceWork.objects.all()
    serializer_class = MaintenanceWorkSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role in ['ADMIN', 'SUPERVISOR', 'SUPER_ADMIN']:
            if user.estate:
                return MaintenanceWork.objects.filter(estate=user.estate)
            return MaintenanceWork.objects.all()
        return MaintenanceWork.objects.none()
