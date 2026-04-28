from django.contrib import admin

from .models import Brand, Category, Product, ProductImage, ProductVariant


class ProductImageInline(admin.TabularInline):
	model = ProductImage
	extra = 1


class ProductVariantInline(admin.TabularInline):
	model = ProductVariant
	extra = 1


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
	list_display = ("name", "kind", "is_active")
	list_filter = ("kind", "is_active")
	search_fields = ("name",)
	prepopulated_fields = {"slug": ("name",)}


@admin.register(Brand)
class BrandAdmin(admin.ModelAdmin):
	list_display = ("name", "is_active")
	list_filter = ("is_active",)
	search_fields = ("name",)
	prepopulated_fields = {"slug": ("name",)}


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
	list_display = (
		"name",
		"category",
		"brand",
		"gender",
		"style",
		"base_color",
		"price",
		"is_featured",
		"is_active",
	)
	list_filter = ("is_active", "is_featured", "gender", "style", "season", "category", "brand")
	search_fields = ("name", "description", "base_color", "brand__name")
	prepopulated_fields = {"slug": ("name",)}
	inlines = [ProductImageInline, ProductVariantInline]


@admin.register(ProductImage)
class ProductImageAdmin(admin.ModelAdmin):
	list_display = ("product", "is_primary", "display_order")
	list_filter = ("is_primary",)


@admin.register(ProductVariant)
class ProductVariantAdmin(admin.ModelAdmin):
	list_display = (
		"product",
		"size",
		"color",
		"sku",
		"stock",
		"low_stock_alert",
		"effective_price",
		"is_active",
	)
	list_filter = ("is_active", "size", "color")
	search_fields = ("product__name", "sku")

	@admin.display(boolean=True, description="Low stock")
	def low_stock_alert(self, obj):
		return obj.stock <= 5
