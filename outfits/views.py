from django.db import transaction
from django.shortcuts import get_object_or_404
from rest_framework import permissions, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from carts.services import CartService
from catalog.models import Product

from .models import Outfit, OutfitItem
from .serializers import OutfitItemCreateSerializer, OutfitSerializer


class OutfitViewSet(viewsets.ModelViewSet):
	serializer_class = OutfitSerializer
	permission_classes = [permissions.IsAuthenticated]

	def get_queryset(self):
		return Outfit.objects.filter(user=self.request.user).prefetch_related(
			"items__product__category", "items__product__brand", "items__product__images"
		)

	def perform_create(self, serializer):
		serializer.save(user=self.request.user)

	@action(detail=True, methods=["post"], url_path="items")
	def add_item(self, request, pk=None):
		outfit = self.get_object()
		serializer = OutfitItemCreateSerializer(data=request.data)
		serializer.is_valid(raise_exception=True)
		product = get_object_or_404(Product, pk=serializer.validated_data["product_id"], is_active=True)
		if OutfitItem.objects.filter(outfit=outfit, product=product).exists():
			return Response(OutfitSerializer(outfit, context={"request": request}).data)

		item = OutfitItem(outfit=outfit, product=product)
		item.full_clean()
		item.save()
		return Response(OutfitSerializer(outfit, context={"request": request}).data)

	@action(detail=True, methods=["delete"], url_path="items/(?P<item_id>[^/.]+)")
	def remove_item(self, request, pk=None, item_id=None):
		outfit = self.get_object()
		deleted_count, _ = OutfitItem.objects.filter(outfit=outfit, pk=item_id).delete()
		if not deleted_count:
			return Response(status=status.HTTP_404_NOT_FOUND)
		return Response(status=status.HTTP_204_NO_CONTENT)

	@action(detail=True, methods=["post"], url_path="add-to-cart")
	@transaction.atomic
	def add_to_cart(self, request, pk=None):
		outfit = self.get_object()
		items = outfit.items.select_related("product").all()
		if not items.exists():
			return Response({"detail": "Outfit is empty."}, status=status.HTTP_400_BAD_REQUEST)

		for outfit_item in items:
			variant = outfit_item.product.variants.filter(is_active=True, stock__gt=0).first()
			if not variant:
				return Response(
					{"detail": f"No in-stock variant for product {outfit_item.product.name}."},
					status=status.HTTP_400_BAD_REQUEST,
				)
			CartService.add_item(request.user, variant.id, 1)

		return Response({"detail": "Outfit added to cart."})
