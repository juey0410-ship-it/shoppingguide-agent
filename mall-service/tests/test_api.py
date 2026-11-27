from fastapi.testclient import TestClient

from mall_service.main import app

client = TestClient(app)


def test_health_check() -> None:
    response = client.get("/api/v1/health")

    assert response.status_code == 200
    payload = response.json()
    assert payload["status"] == "ok"
    assert payload["service"] == "mall-service"
    assert payload["product_count"] == 3


def test_list_products() -> None:
    response = client.get("/api/v1/products")

    assert response.status_code == 200
    assert response.json()[0] == {
        "sku": "NB-B26",
        "name": "极光 Studio 16",
        "price": 9199,
        "stock": 12,
    }


def test_filter_products() -> None:
    response = client.get("/api/v1/products", params={"max_price": 9000})

    assert response.status_code == 200
    assert [product["sku"] for product in response.json()] == ["NB-XP14"]


def test_get_product_not_found() -> None:
    response = client.get("/api/v1/products/UNKNOWN")

    assert response.status_code == 404
