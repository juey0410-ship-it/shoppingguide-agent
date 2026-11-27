# 架构说明

## 总览

`mall-agent` 是一个本地优先的三服务项目。浏览器访问 Next.js 应用；用户与 Agent 对话时，请求进入 `agent-service`，Agent 再通过 HTTP 工具调用 `mall-service`。

```text
Browser
  │
  ├── GET /status ──────────────┐
  │                             │
  └── /demo、/chat              │
            │                   │
            ▼                   │
      web (Next.js)             │
            │                   │
            ▼                   │
     agent-service              │
     FastAPI + Agents SDK       │
            │                   │
            ├── OpenAI model    │
            │                   │
            ▼                   │
      mall-service ◀────────────┘
      FastAPI mock API
```

## 服务职责

### `web`

- 提供 `/demo` 下的三阶段教学界面。
- 提供 `/status`，由 Next.js 服务端并行探测三个服务。
- 不持有模型凭据，不直接访问商城数据文件。

### `agent-service`

- 使用 OpenAI Agents SDK 定义 Agent、指令和工具。
- `GET /api/v1/health` 返回进程、SDK、模型和 Key 配置状态。
- `POST /api/v1/chat` 执行一次 Agent Run。
- 商品查询与库存查询通过 `mall-service` 的 HTTP API 完成。
- 没有 API Key 时进程仍可启动，便于本地骨架与网络链路自检。

### `mall-service`

- 提供确定性的商品、库存数据。
- 作为 Agent 的业务 Tool 后端，也可以被前端或其他服务直接调试。
- 当前数据保存在进程内存中，不连接数据库。

## 关键数据流

1. 用户向 `agent-service` 提交自然语言消息。
2. Agent 根据任务选择 `search_products` 或 `get_product_inventory` 工具。
3. 工具向 `mall-service` 发起 HTTP 请求。
4. Agent 使用工具结果生成最终回复。
5. `/status` 独立探测三个服务，不依赖 Agent Run 是否发生。

## 配置

| 变量 | 所属服务 | 默认值 |
| --- | --- | --- |
| `WEB_PORT` | web / 本地脚本 | `3000` |
| `AGENT_PORT` | agent-service / 本地脚本 | `8001` |
| `MALL_PORT` | mall-service / 本地脚本 | `8002` |
| `AGENT_SERVICE_URL` | web | `http://127.0.0.1:8001` |
| `MALL_SERVICE_URL` | web | `http://127.0.0.1:8002` |
| `AGENT_MALL_SERVICE_URL` | agent-service | `http://127.0.0.1:8002` |
| `AGENT_OPENAI_MODEL` | agent-service | `gpt-5-mini` |
| `OPENAI_API_KEY` | agent-service | 空 |

## 设计边界

- 教学 Demo 的前端静态场景与真实 Agent Runtime 是两个层次：演示数据继续明确标注为 Mock，服务状态则反映本地进程的真实结果。
- Tool 调用使用独立业务服务，避免把商城数据访问、模型编排和页面渲染揉成一个进程。
- 自检只声明被实际请求验证的结果，不根据配置文件推断服务在线。
