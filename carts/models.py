from django.conf import settings
from django.core.exceptions import ValidationError
from django.db import models
from django.db.models import Q

from catalog.models import Product, ProductVariant


class Cart(models.Model):
	user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="carts")
	is_active = models.BooleanField(default=True)
	created_at = models.DateTimeField(auto_now_add=True)
	updated_at = models.DateTimeField(auto_now=True)

	class Meta:
		constraints = [
			models.UniqueConstraint(
				fields=["user"],
				condition=Q(is_active=True),
				name="unique_active_cart_per_user",
			)
		]
		ordering = ["-created_at"]

	@property
	def total_amount(self):
		return sum(item.subtotal for item in self.items.select_related("product_variant", "product_variant__product"))

	def __str__(self):
		return f"Cart<{self.user}>"


class CartItem(models.Model):
	cart = models.ForeignKey(Cart, on_delete=models.CASCADE, related_name="items")
	product_variant = models.ForeignKey(ProductVariant, on_delete=models.PROTECT, related_name="cart_items")
	quantity = models.PositiveIntegerField(default=1)
	created_at = models.DateTimeField(auto_now_add=True)

	class Meta:
		unique_together = ("cart", "product_variant")

	def clean(self):
		if self.quantity <= 0:
			raise ValidationError("Quantity must be greater than zero.")
		if self.quantity > self.product_variant.stock:
			raise ValidationError("Quantity exceeds available stock.")

	@property
	def subtotal(self):
		return self.product_variant.effective_price * self.quantity

	def __str__(self):
		return f"{self.product_variant} x {self.quantity}"


class Wishlist(models.Model):
	user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="wishlist")
	created_at = models.DateTimeField(auto_now_add=True)

	def __str__(self):
		return f"Wishlist<{self.user}>"


class WishlistItem(models.Model):
	wishlist = models.ForeignKey(Wishlist, on_delete=models.CASCADE, related_name="items")
	product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name="wishlist_entries")
	created_at = models.DateTimeField(auto_now_add=True)

	class Meta:
		unique_together = ("wishlist", "product")
		ordering = ["-created_at"]

	def __str__(self):
		return f"{self.wishlist.user} -> {self.product.name}"
