from django.db import transaction
from django.shortcuts import get_object_or_404

from catalog.models import Product, ProductVariant

from .models import Cart, CartItem, Wishlist, WishlistItem


class CartService:
    @staticmethod
    def get_or_create_active_cart(user):
        cart, _ = Cart.objects.get_or_create(user=user, is_active=True)
        return cart

    @staticmethod
    @transaction.atomic
    def add_item(user, variant_id, quantity):
        cart = CartService.get_or_create_active_cart(user)
        variant = get_object_or_404(
            ProductVariant.objects.select_related("product"),
            pk=variant_id,
            is_active=True,
            product__is_active=True,
        )
        if quantity > variant.stock:
            raise ValueError("Quantity exceeds available stock.")

        item, created = CartItem.objects.get_or_create(
            cart=cart,
            product_variant=variant,
            defaults={"quantity": quantity},
        )
        if not created:
            new_quantity = item.quantity + quantity
            if new_quantity > variant.stock:
                raise ValueError("Quantity exceeds available stock.")
            item.quantity = new_quantity
            item.save(update_fields=["quantity"])
        return item

    @staticmethod
    @transaction.atomic
    def update_item(user, item_id, quantity):
        item = get_object_or_404(
            CartItem.objects.select_related("cart", "product_variant"),
            pk=item_id,
            cart__user=user,
            cart__is_active=True,
        )
        if quantity > item.product_variant.stock:
            raise ValueError("Quantity exceeds available stock.")
        item.quantity = quantity
        item.save(update_fields=["quantity"])
        return item


class WishlistService:
    @staticmethod
    def get_or_create_wishlist(user):
        wishlist, _ = Wishlist.objects.get_or_create(user=user)
        return wishlist

    @staticmethod
    def toggle_product(user, product_id):
        wishlist = WishlistService.get_or_create_wishlist(user)
        product = get_object_or_404(Product, pk=product_id, is_active=True)
        entry = WishlistItem.objects.filter(wishlist=wishlist, product=product)
        if entry.exists():
            entry.delete()
            return False
        WishlistItem.objects.create(wishlist=wishlist, product=product)
        return True
