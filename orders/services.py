from decimal import Decimal

from django.db import transaction
from django.shortcuts import get_object_or_404

from carts.models import Cart

from .models import Address, Order, OrderItem
from .serializers import calculate_totals


class OrderService:
    @staticmethod
    @transaction.atomic
    def checkout(*, user, address_id, payment_method, notes=""):
        address = get_object_or_404(Address, pk=address_id, user=user)
        cart = get_object_or_404(
            Cart.objects.prefetch_related("items__product_variant__product"),
            user=user,
            is_active=True,
        )

        items = list(cart.items.select_related("product_variant__product").all())
        if not items:
            raise ValueError("Cart is empty.")

        subtotal = Decimal("0.00")
        for item in items:
            variant = item.product_variant
            if variant.stock <= 0:
                raise ValueError(f"{variant.product.name} is out of stock.")
            if item.quantity > variant.stock:
                raise ValueError(f"Insufficient stock for {variant.product.name}.")
            subtotal += variant.effective_price * item.quantity

        shipping_fee, tax_amount, total_amount = calculate_totals(subtotal)

        order = Order.objects.create(
            user=user,
            address=address,
            payment_method=payment_method,
            notes=notes,
            subtotal=subtotal,
            shipping_fee=shipping_fee,
            tax_amount=tax_amount,
            total_amount=total_amount,
            status=Order.Status.PAID if payment_method in {"card", "wallet"} else Order.Status.PENDING,
        )

        order_items = []
        for item in items:
            variant = item.product_variant
            product = variant.product
            unit_price = variant.effective_price
            line_total = unit_price * item.quantity
            order_items.append(
                OrderItem(
                    order=order,
                    product=product,
                    variant=variant,
                    product_name=product.name,
                    brand_name=product.brand.name if product.brand else "",
                    category_name=product.category.name,
                    size=variant.size,
                    color=variant.color,
                    quantity=item.quantity,
                    unit_price=unit_price,
                    line_total=line_total,
                )
            )

            variant.stock -= item.quantity
            variant.save(update_fields=["stock"])

        OrderItem.objects.bulk_create(order_items)
        cart.items.all().delete()
        return order
