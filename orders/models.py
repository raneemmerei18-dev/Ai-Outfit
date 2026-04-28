import uuid

from django.conf import settings
from django.db import models

from catalog.models import Product, ProductVariant


class Address(models.Model):
	user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="addresses")
	full_name = models.CharField(max_length=120)
	phone = models.CharField(max_length=20)
	line1 = models.CharField(max_length=255)
	line2 = models.CharField(max_length=255, blank=True)
	city = models.CharField(max_length=100)
	state = models.CharField(max_length=100)
	postal_code = models.CharField(max_length=20)
	country = models.CharField(max_length=100, default="India")
	is_default = models.BooleanField(default=False)
	created_at = models.DateTimeField(auto_now_add=True)

	class Meta:
		ordering = ["-is_default", "-created_at"]

	def __str__(self):
		return f"{self.full_name}, {self.city}"


class Order(models.Model):
	class PaymentMethod(models.TextChoices):
		COD = "cod", "Cash On Delivery"
		CARD = "card", "Card"
		WALLET = "wallet", "Wallet"

	class Status(models.TextChoices):
		PENDING = "pending", "Pending"
		PAID = "paid", "Paid"
		PROCESSING = "processing", "Processing"
		SHIPPED = "shipped", "Shipped"
		DELIVERED = "delivered", "Delivered"
		CANCELLED = "cancelled", "Cancelled"

	user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="orders")
	address = models.ForeignKey(Address, on_delete=models.SET_NULL, null=True, related_name="orders")
	order_number = models.CharField(max_length=32, unique=True, editable=False)
	payment_method = models.CharField(max_length=20, choices=PaymentMethod.choices)
	status = models.CharField(max_length=20, choices=Status.choices, default=Status.PENDING)
	subtotal = models.DecimalField(max_digits=12, decimal_places=2, default=0)
	shipping_fee = models.DecimalField(max_digits=12, decimal_places=2, default=0)
	tax_amount = models.DecimalField(max_digits=12, decimal_places=2, default=0)
	discount_amount = models.DecimalField(max_digits=12, decimal_places=2, default=0)
	total_amount = models.DecimalField(max_digits=12, decimal_places=2, default=0)
	notes = models.TextField(blank=True)
	placed_at = models.DateTimeField(auto_now_add=True)
	updated_at = models.DateTimeField(auto_now=True)

	class Meta:
		ordering = ["-placed_at"]

	def save(self, *args, **kwargs):
		if not self.order_number:
			self.order_number = f"SM-{uuid.uuid4().hex[:10].upper()}"
		super().save(*args, **kwargs)

	def __str__(self):
		return self.order_number


class OrderItem(models.Model):
	order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name="items")
	product = models.ForeignKey(Product, on_delete=models.SET_NULL, null=True, blank=True, related_name="order_items")
	variant = models.ForeignKey(
		ProductVariant,
		on_delete=models.SET_NULL,
		null=True,
		blank=True,
		related_name="order_items",
	)
	product_name = models.CharField(max_length=180)
	brand_name = models.CharField(max_length=120, blank=True)
	category_name = models.CharField(max_length=120, blank=True)
	size = models.CharField(max_length=20, blank=True)
	color = models.CharField(max_length=50, blank=True)
	quantity = models.PositiveIntegerField()
	unit_price = models.DecimalField(max_digits=12, decimal_places=2)
	line_total = models.DecimalField(max_digits=12, decimal_places=2)

	class Meta:
		ordering = ["id"]

	def __str__(self):
		return f"{self.product_name} x {self.quantity}"
