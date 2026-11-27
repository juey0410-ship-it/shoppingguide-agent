# Codex Sessions

这里用于放置课程制作过程中从 Codex 导出的会话文件。

建议按日期或课程阶段命名，例如：

```text
codex_sessions/
├── 2026-11-24-project-init.md
└── 2026-11-26-agent-tools.md
```

提交前先检查会话中是否包含 API Key、内部地址、个人信息或其他不适合公开的内容。当前仓库初始化时尚未包含会话导出文件。

## 导出会话

使用项目内的 `codex-export` skill 导出精简版会话：

```bash
make export-session \
  SESSION_ID=<session-id> \
  EXPORT_FILE=codex_sessions/2026-11-27-project-init.md
```

精简版保留用户和助手的对话文本，过滤工具调用、工具输出、系统消息及注入上下文。
