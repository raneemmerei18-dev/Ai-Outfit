from decimal import Decimal

from django.core.management.base import BaseCommand

from catalog.models import Brand, Category, Product, ProductVariant


class Command(BaseCommand):
    help = "Seed StyleMatch sample fashion data"

    def handle(self, *args, **options):
        categories = [
            ("Tops", "top"),
            ("Bottoms", "bottom"),
            ("Shoes", "shoes"),
            ("Accessories", "accessory"),
            ("Outerwear", "outerwear"),
        ]
        category_map = {}
        for name, kind in categories:
            obj, _ = Category.objects.get_or_create(name=name, defaults={"kind": kind})
            category_map[kind] = obj

        brands = ["UrbanThread", "NovaFit", "ClassicLine", "StreetPeak"]
        brand_map = {}
        for name in brands:
            obj, _ = Brand.objects.get_or_create(name=name)
            brand_map[name] = obj

        products = [
            {
                "name": "Classic White Shirt",
                "category": "top",
                "brand": "ClassicLine",
                "gender": "men",
                "season": "all",
                "style": "formal",
                "base_color": "white",
                "price": Decimal("59.99"),
            },
            {
                "name": "Slim Fit Chinos",
                "category": "bottom",
                "brand": "NovaFit",
                "gender": "men",
                "season": "autumn",
                "style": "casual",
                "base_color": "beige",
                "price": Decimal("79.99"),
            },
            {
                "name": "Leather Sneakers",
                "category": "shoes",
                "brand": "UrbanThread",
                "gender": "unisex",
                "season": "all",
                "style": "casual",
                "base_color": "black",
                "price": Decimal("99.99"),
                "is_featured": True,
            },
            {
                "name": "Minimal Wrist Watch",
                "category": "accessory",
                "brand": "StreetPeak",
                "gender": "unisex",
                "season": "all",
                "style": "business",
                "base_color": "black",
                "price": Decimal("129.99"),
            },
        ]

        for data in products:
            product, _ = Product.objects.get_or_create(
                name=data["name"],
                defaults={
                    "category": category_map[data["category"]],
                    "brand": brand_map[data["brand"]],
                    "gender": data["gender"],
                    "season": data["season"],
                    "style": data["style"],
                    "base_color": data["base_color"],
                    "price": data["price"],
                    "is_featured": data.get("is_featured", False),
                },
            )

            ProductVariant.objects.get_or_create(
                product=product,
                size="M",
                color=data["base_color"],
                defaults={"sku": f"{product.id}-M-{data['base_color']}", "stock": 20},
            )

        self.stdout.write(self.style.SUCCESS("Seed data loaded successfully."))
