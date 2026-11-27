# Agent Service

电商 Agent 本体，使用 OpenAI Agents SDK 负责对话编排和工具调用，并通过 HTTP 与 `mall-service` 交互。

## 启动

在仓库根目录安装依赖后运行：

```bash
cd agent-service
python -m uvicorn agent_service.main:app --reload --port 8001
```

接口文档位于 `http://127.0.0.1:8001/docs`。

## 模型配置

```bash
cp .env.example .env
```

在 `.env` 中填写 `OPENAI_API_KEY`。未配置 Key 时服务仍会启动，`/api/v1/health` 会返回 `configured: false`，真实对话接口返回 `503`。

## 接口

- `GET /api/v1/health`
- `POST /api/v1/chat`

Agent 当前可调用 `search_products` 和 `get_product_inventory` 两个商城工具。
