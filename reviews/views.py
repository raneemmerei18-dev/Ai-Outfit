from django.shortcuts import get_object_or_404
from rest_framework.exceptions import PermissionDenied
from rest_framework import generics, permissions

from catalog.models import Product
from orders.models import OrderItem

from .models import Review
from .serializers import ReviewSerializer


class ProductReviewListCreateView(generics.ListCreateAPIView):
	serializer_class = ReviewSerializer

	def get_permissions(self):
		if self.request.method == "POST":
			return [permissions.IsAuthenticated()]
		return [permissions.AllowAny()]

	def get_queryset(self):
		product_id = self.kwargs["product_id"]
		return Review.objects.filter(product_id=product_id, is_approved=True).select_related("user")

	def perform_create(self, serializer):
		product = get_object_or_404(Product, pk=self.kwargs["product_id"], is_active=True)
		has_purchased = OrderItem.objects.filter(
			order__user=self.request.user,
			order__status__in=["paid", "processing", "shipped", "delivered"],
			product_id=product.id,
		).exists()
		if not has_purchased:
			raise PermissionDenied("Only verified buyers can review this product.")
		serializer.save(user=self.request.user, product=product)
