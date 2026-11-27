# 本地开发

## 首次安装

```bash
conda activate agent-camp
make install
```

项目统一使用 Python 3.14。安装命令会把两个服务以 editable 模式装入当前激活的 Conda 环境，本地默认使用 `agent-camp`；如需使用其他环境，可在执行 `make` 时传入 `PYTHON=/path/to/python`。

## 启动全部服务

```bash
make dev
```

脚本按 `mall-service → agent-service → web` 的顺序启动服务，并持续显示三个进程的日志。按 `Ctrl+C` 会关闭本次启动的全部进程。

## 分服务排查

```bash
curl http://127.0.0.1:8002/api/v1/health
curl http://127.0.0.1:8001/api/v1/health
curl http://127.0.0.1:3000/status
```

`/status` 页面显示三种结果：

- 运行中：服务可达且返回 `status: ok`。
- 待配置：服务可达，但缺少模型 Key；这不算服务启动失败。
- 未连接：请求失败、超时或返回格式不正确。

## 自动化自检

```bash
make check
```

该命令适合新环境接入和 CI 前的本地快速验证。它验证三个进程启动、两个健康接口、状态页服务端探测以及最终“启动成功”页面，而不是只检查端口是否被占用。
