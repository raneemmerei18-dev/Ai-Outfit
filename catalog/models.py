from django.core.validators import MinValueValidator
from django.db import models
from django.db.models import Avg
from django.utils.text import slugify


class Category(models.Model):
	class Kind(models.TextChoices):
		TOP = "top", "Top"
		BOTTOM = "bottom", "Bottom"
		SHOES = "shoes", "Shoes"
		ACCESSORY = "accessory", "Accessory"
		OUTERWEAR = "outerwear", "Outerwear"

	name = models.CharField(max_length=120, unique=True)
	slug = models.SlugField(unique=True, blank=True)
	kind = models.CharField(max_length=20, choices=Kind.choices)
	description = models.TextField(blank=True)
	is_active = models.BooleanField(default=True)

	class Meta:
		ordering = ["name"]

	def save(self, *args, **kwargs):
		if not self.slug:
			self.slug = slugify(self.name)
		super().save(*args, **kwargs)

	def __str__(self):
		return self.name


class Brand(models.Model):
	name = models.CharField(max_length=120, unique=True)
	slug = models.SlugField(unique=True, blank=True)
	description = models.TextField(blank=True)
	is_active = models.BooleanField(default=True)

	class Meta:
		ordering = ["name"]

	def save(self, *args, **kwargs):
		if not self.slug:
			self.slug = slugify(self.name)
		super().save(*args, **kwargs)

	def __str__(self):
		return self.name


class Product(models.Model):
	class Gender(models.TextChoices):
		MEN = "men", "Men"
		WOMEN = "women", "Women"
		UNISEX = "unisex", "Unisex"

	class Season(models.TextChoices):
		SPRING = "spring", "Spring"
		SUMMER = "summer", "Summer"
		AUTUMN = "autumn", "Autumn"
		WINTER = "winter", "Winter"
		ALL = "all", "All Season"

	class Style(models.TextChoices):
		CASUAL = "casual", "Casual"
		FORMAL = "formal", "Formal"
		STREET = "street", "Street"
		SPORTY = "sporty", "Sporty"
		PARTY = "party", "Party"
		BUSINESS = "business", "Business"

	name = models.CharField(max_length=180)
	slug = models.SlugField(unique=True, blank=True)
	description = models.TextField(blank=True)
	category = models.ForeignKey(Category, on_delete=models.PROTECT, related_name="products")
	brand = models.ForeignKey(
		Brand, on_delete=models.SET_NULL, null=True, blank=True, related_name="products"
	)
	gender = models.CharField(max_length=10, choices=Gender.choices, default=Gender.UNISEX)
	season = models.CharField(max_length=10, choices=Season.choices, default=Season.ALL)
	style = models.CharField(max_length=20, choices=Style.choices, default=Style.CASUAL)
	base_color = models.CharField(max_length=50)
	material = models.CharField(max_length=80, blank=True)
	price = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(0)])
	is_featured = models.BooleanField(default=False)
	is_active = models.BooleanField(default=True)
	created_at = models.DateTimeField(auto_now_add=True)
	updated_at = models.DateTimeField(auto_now=True)

	class Meta:
		ordering = ["-created_at"]
		indexes = [
			models.Index(fields=["is_active", "is_featured"]),
			models.Index(fields=["style", "season", "gender"]),
			models.Index(fields=["base_color"]),
		]

	def save(self, *args, **kwargs):
		if not self.slug:
			self.slug = slugify(self.name)
		super().save(*args, **kwargs)

	@property
	def average_rating(self):
		return self.reviews.aggregate(avg=Avg("rating")).get("avg") or 0

	def __str__(self):
		return self.name


class ProductImage(models.Model):
	product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name="images")
	image = models.ImageField(upload_to="products/")
	alt_text = models.CharField(max_length=255, blank=True)
	is_primary = models.BooleanField(default=False)
	display_order = models.PositiveIntegerField(default=0)

	class Meta:
		ordering = ["display_order", "id"]

	def __str__(self):
		return f"{self.product.name} image"


class ProductVariant(models.Model):
	product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name="variants")
	size = models.CharField(max_length=20)
	color = models.CharField(max_length=50)
	sku = models.CharField(max_length=50, unique=True)
	stock = models.PositiveIntegerField(default=0)
	price_override = models.DecimalField(
		max_digits=10,
		decimal_places=2,
		blank=True,
		null=True,
		validators=[MinValueValidator(0)],
	)
	is_active = models.BooleanField(default=True)

	class Meta:
		unique_together = ("product", "size", "color")
		ordering = ["product", "size", "color"]

	@property
	def effective_price(self):
		return self.price_override if self.price_override is not None else self.product.price

	def __str__(self):
		return f"{self.product.name} - {self.size}/{self.color}"
