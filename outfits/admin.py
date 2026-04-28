from django.contrib import admin

from .models import Outfit, OutfitItem


class OutfitItemInline(admin.TabularInline):
	model = OutfitItem
	extra = 0


@admin.register(Outfit)
class OutfitAdmin(admin.ModelAdmin):
	list_display = ("id", "name", "user", "updated_at")
	list_filter = ("updated_at",)
	search_fields = ("name", "user__username", "user__email")
	inlines = [OutfitItemInline]


@admin.register(OutfitItem)
class OutfitItemAdmin(admin.ModelAdmin):
	list_display = ("outfit", "product", "created_at")
	search_fields = ("outfit__name", "product__name")
