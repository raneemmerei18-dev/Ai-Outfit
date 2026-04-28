from django.contrib.auth.models import AbstractUser
from django.db import models


class CustomUser(AbstractUser):
	class Role(models.TextChoices):
		CUSTOMER = "customer", "Customer"
		MANAGER = "manager", "Manager"
		ADMIN = "admin", "Admin"

	class Gender(models.TextChoices):
		MEN = "men", "Men"
		WOMEN = "women", "Women"
		UNISEX = "unisex", "Unisex"

	role = models.CharField(max_length=20, choices=Role.choices, default=Role.CUSTOMER)
	phone = models.CharField(max_length=20, blank=True)
	preferred_gender = models.CharField(
		max_length=10, choices=Gender.choices, default=Gender.UNISEX
	)
	profile_image = models.ImageField(upload_to="profiles/", blank=True, null=True)
	is_email_verified = models.BooleanField(default=False)
	created_at = models.DateTimeField(auto_now_add=True)
	updated_at = models.DateTimeField(auto_now=True)

	class Meta:
		ordering = ["-date_joined"]

	def __str__(self):
		return self.username
