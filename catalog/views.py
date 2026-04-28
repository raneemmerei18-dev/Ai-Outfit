from django.shortcuts import get_object_or_404
from django.db.models import Count
from rest_framework import permissions, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from recommendations.services import RecommendationService

from .models import Category, Product
from .serializers import CategorySerializer, ProductDetailSerializer, ProductListSerializer, ProductWriteSerializer


class IsAdminOrManagerForWrite(permissions.BasePermission):
	def has_permission(self, request, view):
		if request.method in permissions.SAFE_METHODS:
			return True

		user = request.user
		if not user or not user.is_authenticated:
			return False

		return getattr(user, "role", None) in {"admin", "manager"} or bool(getattr(user, "is_staff", False))


class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
	permission_classes = [permissions.AllowAny]
	serializer_class = CategorySerializer

	def get_queryset(self):
		return Category.objects.filter(is_active=True).annotate(product_count=Count("products")).order_by("name")


class ProductViewSet(viewsets.ModelViewSet):
	permission_classes = [IsAdminOrManagerForWrite]
	filterset_fields = ["category", "brand", "style", "season", "gender", "is_featured"]
	search_fields = ["name", "description", "base_color", "brand__name", "category__name"]
	ordering_fields = ["price", "created_at", "name"]
	ordering = ["-created_at"]

	def get_queryset(self):
		return (
			Product.objects.filter(is_active=True)
			.select_related("category", "brand")
			.prefetch_related("images", "variants")
		)

	def get_serializer_class(self):
		if self.action in {"create", "update", "partial_update", "destroy"}:
			return ProductWriteSerializer
		if self.action == "retrieve":
			return ProductDetailSerializer
		return ProductListSerializer

	@action(detail=False, methods=["get"], url_path="featured")
	def featured(self, request):
		queryset = self.filter_queryset(self.get_queryset().filter(is_featured=True))
		page = self.paginate_queryset(queryset)
		if page is not None:
			serializer = ProductListSerializer(page, many=True, context={"request": request})
			return self.get_paginated_response(serializer.data)
		serializer = ProductListSerializer(queryset, many=True, context={"request": request})
		return Response(serializer.data)

	@action(detail=False, methods=["get"], url_path="search")
	def search(self, request):
		queryset = self.filter_queryset(self.get_queryset())
		page = self.paginate_queryset(queryset)
		if page is not None:
			serializer = ProductListSerializer(page, many=True, context={"request": request})
			return self.get_paginated_response(serializer.data)
		serializer = ProductListSerializer(queryset, many=True, context={"request": request})
		return Response(serializer.data)

	@action(detail=True, methods=["get"], url_path="recommendations")
	def recommendations(self, request, pk=None):
		product = get_object_or_404(self.get_queryset(), pk=pk)
		recommended = RecommendationService.complete_look(product)
		serializer = ProductListSerializer(recommended, many=True, context={"request": request})
		return Response(serializer.data)

	@action(detail=True, methods=["get"], url_path="similar")
	def similar(self, request, pk=None):
		product = get_object_or_404(self.get_queryset(), pk=pk)
		similar_products = RecommendationService.similar_products(product)
		serializer = ProductListSerializer(similar_products, many=True, context={"request": request})
		return Response(serializer.data)
