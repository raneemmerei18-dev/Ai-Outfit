from django.conf import settings
from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models

from catalog.models import Product


class Review(models.Model):
	user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="reviews")
	product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name="reviews")
	rating = models.PositiveSmallIntegerField(
		validators=[MinValueValidator(1), MaxValueValidator(5)]
	)
	title = models.CharField(max_length=120, blank=True)
	comment = models.TextField(blank=True)
	is_approved = models.BooleanField(default=True)
	created_at = models.DateTimeField(auto_now_add=True)
	updated_at = models.DateTimeField(auto_now=True)

	class Meta:
		unique_together = ("user", "product")
		ordering = ["-created_at"]

	def __str__(self):
		return f"{self.product.name} ({self.rating})"
