from django.conf import settings
from django.db.models.signals import post_save
from django.dispatch import receiver

from .models import Cart, Wishlist


@receiver(post_save, sender=settings.AUTH_USER_MODEL)
def create_user_cart_and_wishlist(sender, instance, created, **kwargs):
    if created:
        Cart.objects.get_or_create(user=instance, is_active=True)
        Wishlist.objects.get_or_create(user=instance)
