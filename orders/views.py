from rest_framework import permissions, status, viewsets
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Address, Order
from .serializers import AddressSerializer, CheckoutSerializer, OrderSerializer
from .services import OrderService


class AddressViewSet(viewsets.ModelViewSet):
	serializer_class = AddressSerializer
	permission_classes = [permissions.IsAuthenticated]

	def get_queryset(self):
		return Address.objects.filter(user=self.request.user)

	def perform_create(self, serializer):
		serializer.save(user=self.request.user)


class CheckoutView(APIView):
	permission_classes = [permissions.IsAuthenticated]

	def post(self, request):
		serializer = CheckoutSerializer(data=request.data)
		serializer.is_valid(raise_exception=True)
		try:
			order = OrderService.checkout(
				user=request.user,
				address_id=serializer.validated_data["address_id"],
				payment_method=serializer.validated_data["payment_method"],
				notes=serializer.validated_data.get("notes", ""),
			)
		except ValueError as exc:
			return Response({"detail": str(exc)}, status=status.HTTP_400_BAD_REQUEST)

		return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)


class OrderViewSet(viewsets.ReadOnlyModelViewSet):
	serializer_class = OrderSerializer
	permission_classes = [permissions.IsAuthenticated]

	def get_queryset(self):
		return Order.objects.filter(user=self.request.user).select_related("address").prefetch_related("items")
