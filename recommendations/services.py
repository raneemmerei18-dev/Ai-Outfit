from django.db.models import Q

from catalog.models import Category, Product


class RecommendationService:
    COLOR_COMPATIBILITY = {
        "black": {"white", "gray", "beige", "blue", "red", "black"},
        "white": {"black", "blue", "green", "beige", "white"},
        "blue": {"white", "gray", "black", "beige", "brown", "blue"},
        "beige": {"brown", "white", "black", "blue", "green", "beige"},
        "red": {"black", "white", "gray", "navy", "red"},
        "green": {"white", "beige", "brown", "black", "green"},
    }

    CATEGORY_FLOW = {
        Category.Kind.TOP: [Category.Kind.BOTTOM, Category.Kind.SHOES, Category.Kind.ACCESSORY],
        Category.Kind.BOTTOM: [Category.Kind.TOP, Category.Kind.SHOES, Category.Kind.ACCESSORY],
        Category.Kind.SHOES: [Category.Kind.TOP, Category.Kind.BOTTOM, Category.Kind.ACCESSORY],
        Category.Kind.OUTERWEAR: [Category.Kind.TOP, Category.Kind.BOTTOM, Category.Kind.SHOES],
        Category.Kind.ACCESSORY: [Category.Kind.TOP, Category.Kind.BOTTOM, Category.Kind.SHOES],
    }

    @classmethod
    def _compatible_colors(cls, color):
        normalized = (color or "").strip().lower()
        compatible = cls.COLOR_COMPATIBILITY.get(normalized)
        return compatible or {normalized}

    @classmethod
    def similar_products(cls, product, limit=8):
        queryset = (
            Product.objects.filter(is_active=True)
            .exclude(pk=product.pk)
            .filter(
                Q(category=product.category)
                | Q(style=product.style)
                | Q(base_color__in=cls._compatible_colors(product.base_color))
            )
            .filter(gender__in=[product.gender, Product.Gender.UNISEX])
            .select_related("category", "brand")
            .prefetch_related("images", "variants")
            .distinct()
        )
        if product.season != Product.Season.ALL:
            queryset = queryset.filter(season__in=[product.season, Product.Season.ALL])
        return queryset[:limit]

    @classmethod
    def complete_look(cls, product, limit_per_category=3):
        desired_categories = cls.CATEGORY_FLOW.get(product.category.kind, [])
        compatible_colors = cls._compatible_colors(product.base_color)

        base_query = (
            Product.objects.filter(is_active=True)
            .exclude(pk=product.pk)
            .filter(gender__in=[product.gender, Product.Gender.UNISEX])
            .filter(style=product.style)
            .filter(base_color__in=compatible_colors)
            .select_related("category", "brand")
            .prefetch_related("images", "variants")
        )

        if product.season != Product.Season.ALL:
            base_query = base_query.filter(season__in=[product.season, Product.Season.ALL])

        suggestions = []
        for category_kind in desired_categories:
            picks = list(base_query.filter(category__kind=category_kind)[:limit_per_category])
            suggestions.extend(picks)

        return suggestions
