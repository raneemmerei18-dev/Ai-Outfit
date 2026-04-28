from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import CustomUser


@admin.register(CustomUser)
class CustomUserAdmin(UserAdmin):
	list_display = (
		"username",
		"email",
		"first_name",
		"last_name",
		"role",
		"is_staff",
		"is_active",
	)
	list_filter = ("role", "is_staff", "is_active", "preferred_gender")
	search_fields = ("username", "email", "first_name", "last_name", "phone")
	fieldsets = UserAdmin.fieldsets + (
		(
			"StyleMatch Profile",
			{
				"fields": (
					"role",
					"phone",
					"preferred_gender",
					"profile_image",
					"is_email_verified",
				)
			},
		),
	)
