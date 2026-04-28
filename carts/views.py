from rest_framework import permissions, status
from rest_framework.generics import RetrieveAPIView
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import CartItem
from .serializers import (
	AddCartItemSerializer,
	CartSerializer,
	UpdateCartItemSerializer,
	WishlistSerializer,
	WishlistToggleSerializer,
)
from .services import CartService, WishlistService


class CartView(RetrieveAPIView):
	serializer_class = CartSerializer
	permission_classes = [permissions.IsAuthenticated]

	def get_object(self):
		return CartService.get_or_create_active_cart(self.request.user)


class CartAddItemView(APIView):
	permission_classes = [permissions.IsAuthenticated]

	def post(self, request):
		serializer = AddCartItemSerializer(data=request.data)
		serializer.is_valid(raise_exception=True)
		try:
			CartService.add_item(
				request.user,
				serializer.validated_data["variant_id"],
				serializer.validated_data["quantity"],
			)
		except ValueError as exc:
			return Response({"detail": str(exc)}, status=status.HTTP_400_BAD_REQUEST)

		cart = CartService.get_or_create_active_cart(request.user)
		return Response(CartSerializer(cart, context={"request": request}).data)


class CartItemUpdateDeleteView(APIView):
	permission_classes = [permissions.IsAuthenticated]

	def patch(self, request, pk):
		serializer = UpdateCartItemSerializer(data=request.data)
		serializer.is_valid(raise_exception=True)
		try:
			CartService.update_item(request.user, pk, serializer.validated_data["quantity"])
		except ValueError as exc:
			return Response({"detail": str(exc)}, status=status.HTTP_400_BAD_REQUEST)

		cart = CartService.get_or_create_active_cart(request.user)
		return Response(CartSerializer(cart, context={"request": request}).data)

	def delete(self, request, pk):
		item = CartItem.objects.filter(pk=pk, cart__user=request.user, cart__is_active=True).first()
		if not item:
			return Response(status=status.HTTP_404_NOT_FOUND)
		item.delete()
		return Response(status=status.HTTP_204_NO_CONTENT)


class WishlistView(APIView):
	permission_classes = [permissions.IsAuthenticated]

	def get(self, request):
		wishlist = WishlistService.get_or_create_wishlist(request.user)
		return Response(WishlistSerializer(wishlist, context={"request": request}).data)


class WishlistToggleView(APIView):
	permission_classes = [permissions.IsAuthenticated]

	def post(self, request):
		serializer = WishlistToggleSerializer(data=request.data)
		serializer.is_valid(raise_exception=True)
		added = WishlistService.toggle_product(request.user, serializer.validated_data["product_id"])
		return Response({"added": added})
