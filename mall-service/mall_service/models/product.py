from pydantic import BaseModel, Field


class Product(BaseModel):
    sku: str
    name: str
    price: int = Field(ge=0, description="Price in CNY")
    stock: int = Field(ge=0)
