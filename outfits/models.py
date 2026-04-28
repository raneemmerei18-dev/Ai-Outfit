from django.conf import settings
from django.core.exceptions import ValidationError
from django.db import models

from catalog.models import Category, Product


class Outfit(models.Model):
	user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="outfits")
	name = models.CharField(max_length=120)
	created_at = models.DateTimeField(auto_now_add=True)
	updated_at = models.DateTimeField(auto_now=True)

	class Meta:
		ordering = ["-updated_at"]

	def __str__(self):
		return f"{self.user.username} - {self.name}"


class OutfitItem(models.Model):
	outfit = models.ForeignKey(Outfit, on_delete=models.CASCADE, related_name="items")
	product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name="outfit_items")
	created_at = models.DateTimeField(auto_now_add=True)

	class Meta:
		unique_together = ("outfit", "product")

	def clean(self):
		if not self.product_id or not self.outfit_id:
			return

		category_kind = self.product.category.kind
		if category_kind == Category.Kind.ACCESSORY:
			return

		existing_same_kind = self.outfit.items.exclude(pk=self.pk).filter(
			product__category__kind=category_kind
		)
		if existing_same_kind.exists():
			raise ValidationError("Outfit already has an item in this category type.")

	def __str__(self):
		return f"{self.outfit.name} -> {self.product.name}"
