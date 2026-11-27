from mall_service.models.product import Product

_PRODUCTS = [
    Product(sku="NB-B26", name="极光 Studio 16", price=9199, stock=12),
    Product(sku="NB-XP14", name="星河 Pro 14", price=8699, stock=28),
    Product(sku="NB-FG15", name="峰岚 Gaming 15", price=9999, stock=8),
]


def list_all() -> list[Product]:
    return list(_PRODUCTS)


def get(sku: str) -> Product | None:
    return next((product for product in _PRODUCTS if product.sku == sku), None)
