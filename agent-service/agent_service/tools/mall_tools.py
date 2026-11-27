import json
from typing import Any

import httpx
from agents import function_tool

from agent_service.core.config import get_settings


async def _get(path: str, params: dict[str, Any] | None = None) -> Any:
    settings = get_settings()
    async with httpx.AsyncClient(
        base_url=settings.mall_service_url,
        timeout=5.0,
    ) as client:
        response = await client.get(path, params=params)
        response.raise_for_status()
        return response.json()


@function_tool
async def search_products(max_price: int, keyword: str = "") -> str:
    """Search the mock mall for products within a CNY budget."""
    products = await _get(
        "/api/v1/products",
        {"max_price": max_price, "keyword": keyword},
    )
    return json.dumps(products, ensure_ascii=False)


@function_tool
async def get_product_inventory(sku: str) -> str:
    """Get the current mock inventory for a product SKU."""
    product = await _get(f"/api/v1/products/{sku}")
    return json.dumps(
        {
            "sku": product["sku"],
            "name": product["name"],
            "stock": product["stock"],
        },
        ensure_ascii=False,
    )
