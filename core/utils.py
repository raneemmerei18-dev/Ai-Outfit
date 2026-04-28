from decimal import Decimal


def money(value):
    return Decimal(value).quantize(Decimal("0.01"))
