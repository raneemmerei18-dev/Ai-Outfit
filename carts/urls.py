from django.urls import path

from .views import (
    CartItemUpdateDeleteView,
    CartView,
    CartAddItemView,
    WishlistToggleView,
    WishlistView,
)

urlpatterns = [
    path("cart/", CartView.as_view(), name="cart-detail"),
    path("cart/add/", CartAddItemView.as_view(), name="cart-add-item"),
    path("cart/items/<int:pk>/", CartItemUpdateDeleteView.as_view(), name="cart-item-update-delete"),
    path("wishlist/", WishlistView.as_view(), name="wishlist"),
    path("wishlist/toggle/", WishlistToggleView.as_view(), name="wishlist-toggle"),
]
