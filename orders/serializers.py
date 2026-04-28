from decimal import Decimal

from rest_framework import serializers

from .models import Address, Order, OrderItem


class AddressSerializer(serializers.ModelSerializer):
    class Meta:
        model = Address
        fields = [
            "id",
            "full_name",
            "phone",
            "line1",
            "line2",
            "city",
            "state",
            "postal_code",
            "country",
            "is_default",
        ]


class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = [
            "id",
            "product_name",
            "brand_name",
            "category_name",
            "size",
            "color",
            "quantity",
            "unit_price",
            "line_total",
        ]


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    address = AddressSerializer(read_only=True)

    class Meta:
        model = Order
        fields = [
            "id",
            "order_number",
            "payment_method",
            "status",
            "subtotal",
            "shipping_fee",
            "tax_amount",
            "discount_amount",
            "total_amount",
            "notes",
            "placed_at",
            "address",
            "items",
        ]


class CheckoutSerializer(serializers.Serializer):
    address_id = serializers.IntegerField()
    payment_method = serializers.ChoiceField(choices=Order.PaymentMethod.choices)
    notes = serializers.CharField(required=False, allow_blank=True)


def calculate_totals(subtotal: Decimal):
    tax = (subtotal * Decimal("0.05")).quantize(Decimal("0.01"))
    shipping = Decimal("0.00") if subtotal >= Decimal("500.00") else Decimal("50.00")
    total = subtotal + tax + shipping
    return shipping, tax, total
