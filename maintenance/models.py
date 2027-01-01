from django.db import models
from django.conf import settings

class MaintenanceRequest(models.Model):
    """
    Representa una solicitud de mantenimiento hecha por un residente.
    """
    class Status(models.TextChoices):
        PENDING = 'PENDING', 'Pendiente'
        IN_PROGRESS = 'IN_PROGRESS', 'En Proceso'
        RESOLVED = 'RESOLVED', 'Resuelto'
        CLOSED = 'CLOSED', 'Cerrado'

    title = models.CharField(max_length=200, verbose_name='Título')
    description = models.TextField(verbose_name='Descripción')

    requester = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='maintenance_requests',
        verbose_name='Solicitante'
    )

    apartment = models.ForeignKey(
        'estates.Apartment',
        on_delete=models.CASCADE,
        related_name='maintenance_requests',
        verbose_name='Apartamento'
    )

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.PENDING,
        verbose_name='Estado'
    )

    created_at = models.DateTimeField(auto_now_add=True, verbose_name='Fecha de Creación')
    updated_at = models.DateTimeField(auto_now=True, verbose_name='Última Actualización')

    def __str__(self):
        return f'"{self.title}" para {self.apartment} (Estado: {self.get_status_display()})'


class MaintenanceWork(models.Model):
    """
    Trabajo real de mantenimiento o reparación gestionado por la administración.
    """
    class Status(models.TextChoices):
        SCHEDULED = 'SCHEDULED', 'Programado'
        IN_PROGRESS = 'IN_PROGRESS', 'En proceso'
        COMPLETED = 'COMPLETED', 'Completado'
        CANCELLED = 'CANCELLED', 'Cancelado'

    title = models.CharField(max_length=200, verbose_name='Título')
    description = models.TextField(blank=True, verbose_name='Descripción')

    request = models.ForeignKey(
        MaintenanceRequest,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='works',
        verbose_name='Reporte origen'
    )

    estate = models.ForeignKey(
        'estates.Estate',
        on_delete=models.CASCADE,
        related_name='maintenance_works',
        verbose_name='Edificio'
    )

    contractor = models.CharField(max_length=200, blank=True, verbose_name='Contratista')
    start_date = models.DateField(null=True, blank=True, verbose_name='Fecha de inicio')
    end_date = models.DateField(null=True, blank=True, verbose_name='Fecha de finalización')

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.SCHEDULED,
        verbose_name='Estado'
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.title} ({self.get_status_display()})'
