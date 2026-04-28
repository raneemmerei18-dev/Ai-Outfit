from django.contrib import admin

from .models import Cart, CartItem, Wishlist, WishlistItem


class CartItemInline(admin.TabularInline):
	model = CartItem
	extra = 0


@admin.register(Cart)
class CartAdmin(admin.ModelAdmin):
	list_display = ("id", "user", "is_active", "updated_at")
	list_filter = ("is_active",)
	search_fields = ("user__username", "user__email")
	inlines = [CartItemInline]


@admin.register(CartItem)
class CartItemAdmin(admin.ModelAdmin):
	list_display = ("cart", "product_variant", "quantity")
	search_fields = ("cart__user__username", "product_variant__sku")


@admin.register(Wishlist)
class WishlistAdmin(admin.ModelAdmin):
	list_display = ("id", "user", "created_at")
	search_fields = ("user__username", "user__email")


@admin.register(WishlistItem)
class WishlistItemAdmin(admin.ModelAdmin):
	list_display = ("wishlist", "product", "created_at")
	search_fields = ("wishlist__user__username", "product__name")
