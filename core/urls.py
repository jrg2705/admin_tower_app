from django.contrib import admin
from django.urls import path, include
from rest_framework import routers
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

from accounts.views import UserProfileViewSet
from estates.views import EstateViewSet, ApartmentViewSet, DocumentViewSet
from billing.views import LeaseViewSet, LeaseDocumentViewSet, InvoiceViewSet, PaymentViewSet
from maintenance.views import MaintenanceRequestViewSet, MaintenanceWorkViewSet
from comms.views import AnnouncementViewSet, MessageViewSet
from bookings.views import AmenityViewSet, BookingViewSet

router = routers.DefaultRouter()

router.register(r'users', UserProfileViewSet)
router.register(r'estates', EstateViewSet)
router.register(r'apartments', ApartmentViewSet)
router.register(r'documents', DocumentViewSet)

router.register(r'leases', LeaseViewSet)
router.register(r'lease-documents', LeaseDocumentViewSet)
router.register(r'invoices', InvoiceViewSet)
router.register(r'payments', PaymentViewSet)

router.register(r'maintenance-requests', MaintenanceRequestViewSet)
router.register(r'maintenance-works', MaintenanceWorkViewSet)

router.register(r'announcements', AnnouncementViewSet)
router.register(r'messages', MessageViewSet)

router.register(r'amenities', AmenityViewSet)
router.register(r'bookings', BookingViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('api/', include(router.urls)),
    path('api-auth/', include('rest_framework.urls', namespace='rest_framework')),
]
