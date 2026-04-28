from rest_framework import serializers

from catalog.serializers import ProductListSerializer

from .models import Outfit, OutfitItem


class OutfitItemSerializer(serializers.ModelSerializer):
    product = ProductListSerializer(read_only=True)

    class Meta:
        model = OutfitItem
        fields = ["id", "product", "created_at"]


class OutfitSerializer(serializers.ModelSerializer):
    items = OutfitItemSerializer(many=True, read_only=True)

    class Meta:
        model = Outfit
        fields = ["id", "name", "items", "created_at", "updated_at"]


class OutfitItemCreateSerializer(serializers.Serializer):
    product_id = serializers.IntegerField()
