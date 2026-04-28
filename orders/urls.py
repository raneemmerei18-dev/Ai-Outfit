from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import AddressViewSet, CheckoutView, OrderViewSet

router = DefaultRouter()
router.register("addresses", AddressViewSet, basename="addresses")
router.register("orders", OrderViewSet, basename="orders")

urlpatterns = [
    path("orders/checkout/", CheckoutView.as_view(), name="orders-checkout"),
    path("", include(router.urls)),
]
