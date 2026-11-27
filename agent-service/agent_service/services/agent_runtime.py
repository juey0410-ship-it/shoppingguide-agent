from agents import Agent, Runner

from agent_service.core.config import get_settings
from agent_service.tools.mall_tools import get_product_inventory, search_products

INSTRUCTIONS = """
你是“Mall Agent”电商购物助理。
你的目标是帮助用户挑选商品，并在需要价格、库存或商品信息时调用商城工具。
回复使用简体中文，先给结论，再给简短依据。
商城数据是教学模拟数据，不要把它描述成真实库存或真实交易。
不得声称已经付款或发货；当前系统只支持查询模拟商品与库存。
""".strip()


def build_agent() -> Agent:
    settings = get_settings()
    return Agent(
        name="Mall Agent",
        instructions=INSTRUCTIONS,
        model=settings.openai_model,
        tools=[search_products, get_product_inventory],
    )


async def run_agent(message: str) -> str:
    result = await Runner.run(build_agent(), message)
    return str(result.final_output)
