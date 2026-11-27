# Mall Agent

一个可以在本地完整启动的电商 Agent 教学项目。前端负责工作台与服务状态，Agent 服务使用 OpenAI Agents SDK 完成模型编排和工具调用，模拟商城服务提供确定性的商品业务数据。

## 项目结构

| 目录 | 技术栈 | 默认地址 | 职责 |
| --- | --- | --- | --- |
| `web/` | Node.js、Next.js、TypeScript | `http://127.0.0.1:3000` | 产品演示、Agent 界面与 `/status` 自检页 |
| `agent-service/` | Python、FastAPI、Uvicorn、OpenAI Agents SDK | `http://127.0.0.1:8001` | Agent 本体、对话接口与业务工具 |
| `mall-service/` | Python、FastAPI、Uvicorn | `http://127.0.0.1:8002` | 商品、库存等模拟业务 API |
| `docs/` | Markdown | - | 架构、设计与课程 Demo 资料 |
| `codex_sessions/` | Markdown 会话导出 | - | 课程制作过程中导出的精简版 Codex 会话 |

## 目录结构

```text
mall-agent/
├── web/                    # 前端应用
├── agent-service/
│   ├── agent_service/
│   │   ├── api/            # HTTP 接口
│   │   ├── core/           # 配置与基础设施
│   │   ├── models/         # 领域模型
│   │   ├── services/       # OpenAI Agent Runtime
│   │   ├── tools/          # Agent 可调用工具
│   │   └── workflows/      # 工作流与编排
│   └── tests/
├── mall-service/
│   ├── mall_service/
│   │   ├── api/            # 模拟商城 HTTP 接口
│   │   ├── core/           # 配置与基础设施
│   │   ├── models/         # 商品、订单等领域模型
│   │   ├── repositories/   # 内存或数据库数据访问
│   │   ├── seed/           # 确定性演示数据
│   │   └── services/       # 业务服务
│   └── tests/
├── docs/                   # 架构、开发说明与 Demo 需求
├── scripts/                # 启动与自检脚本
├── skills/codex-export/    # Codex 会话精简导出 skill
├── codex_sessions/         # Codex 会话导出
├── AGENTS.md               # 仓库协作约定
├── PRODUCT.md
├── DESIGN.md
└── Makefile
```

## 环境要求

- Node.js 24（由 `.nvmrc` 指定）
- Python 3.14（当前本地开发环境为 Conda 环境 `agent-camp`）
- GNU Make
- 可选：`OPENAI_API_KEY`，只有调用真实 Agent 对话接口时需要

## 安装

在仓库根目录执行：

```bash
conda activate agent-camp
make install
```

脚本会把两个 Python 服务以 editable 模式安装到当前激活的 Python 环境，并安装前端依赖。也可以手动执行：

```bash
python -m pip install --editable "agent-service[dev]" --editable "mall-service[dev]"
npm --prefix web install
```

如需启用真实模型，复制环境变量模板并填写 Key：

```bash
cp agent-service/.env.example agent-service/.env
```

## 启动

一条命令同时启动三个服务：

```bash
make dev
```

打开以下地址：

- 服务状态：<http://127.0.0.1:3000/status>
- AgentOS 演示：<http://127.0.0.1:3000/demo>
- Agent API 文档：<http://127.0.0.1:8001/docs>
- 商城 API 文档：<http://127.0.0.1:8002/docs>

默认端口可通过 `WEB_PORT`、`AGENT_PORT`、`MALL_PORT` 覆盖。

## 自检

安装完成后执行：

```bash
make check
```

自检脚本会启动三个服务，等待健康检查通过，请求 `/status` 并确认页面显示“启动成功”，最后自动关闭本次启动的进程。

其他常用命令：

```bash
make test       # Python 测试 + 前端类型检查
make lint       # Ruff + TypeScript
make build      # 生产构建前端
```

导出精简版 Codex 会话：

```bash
make export-session \
  SESSION_ID=<session-id> \
  EXPORT_FILE=codex_sessions/2026-11-27-session.md
```

单独运行服务：

```bash
cd mall-service
python -m uvicorn mall_service.main:app --reload --port 8002

cd ../agent-service
python -m uvicorn agent_service.main:app --reload --port 8001

cd ../web
npm run dev
```

## Agent 接口

`POST /api/v1/chat` 会把用户消息交给 OpenAI Agent。Agent 可以调用商城服务查询商品和库存。

```bash
curl -X POST http://127.0.0.1:8001/api/v1/chat \
  -H 'Content-Type: application/json' \
  -d '{"message":"推荐一台一万元以内、适合开发和游戏的笔记本"}'
```

未配置 `OPENAI_API_KEY` 时，健康检查仍然通过，但真实对话接口会返回 `503`，便于先完成本地环境验证。
