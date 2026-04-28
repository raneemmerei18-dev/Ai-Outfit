from django.contrib import admin
from django.db.models import Sum

from .models import Address, Order, OrderItem


@admin.register(Address)
class AddressAdmin(admin.ModelAdmin):
	list_display = ("full_name", "user", "city", "state", "country", "is_default")
	list_filter = ("country", "state", "is_default")
	search_fields = ("full_name", "user__username", "phone", "city")


class OrderItemInline(admin.TabularInline):
	model = OrderItem
	extra = 0
	readonly_fields = (
		"product",
		"variant",
		"product_name",
		"brand_name",
		"category_name",
		"size",
		"color",
		"quantity",
		"unit_price",
		"line_total",
	)


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
	list_display = (
		"order_number",
		"user",
		"payment_method",
		"status",
		"total_amount",
		"placed_at",
	)
	list_filter = ("status", "payment_method", "placed_at")
	search_fields = ("order_number", "user__username", "user__email")
	inlines = [OrderItemInline]
	actions = ["mark_processing", "mark_shipped", "mark_delivered"]

	def changelist_view(self, request, extra_context=None):
		extra_context = extra_context or {}
		analytics = self.get_queryset(request).aggregate(total_sales=Sum("total_amount"))
		extra_context["total_sales"] = analytics.get("total_sales") or 0
		return super().changelist_view(request, extra_context=extra_context)

	@admin.action(description="Mark selected orders as Processing")
	def mark_processing(self, request, queryset):
		queryset.update(status=Order.Status.PROCESSING)

	@admin.action(description="Mark selected orders as Shipped")
	def mark_shipped(self, request, queryset):
		queryset.update(status=Order.Status.SHIPPED)

	@admin.action(description="Mark selected orders as Delivered")
	def mark_delivered(self, request, queryset):
		queryset.update(status=Order.Status.DELIVERED)


@admin.register(OrderItem)
class OrderItemAdmin(admin.ModelAdmin):
	list_display = ("order", "product_name", "quantity", "unit_price", "line_total")
	search_fields = ("order__order_number", "product_name")
