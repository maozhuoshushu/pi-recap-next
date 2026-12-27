<div align="center">

# pi-recap-next

**在 [pi](https://pi.dev) 里按 `Alt+R`，看对话停在哪、下一步做什么。**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

[English](README.md) · 中文

</div>

<!-- TODO：放一段 GIF：回到一个很长的会话，按 Alt+R -->

隔了一阵回到一个长会话，往往要往上翻很久才想起做到哪了。`Alt+R` 在输入框上方写一段两行的回顾：停在哪里、下一步做什么。再按一次收起，或取消还没返回的请求。

它从不在后台运行，也不会自己生成。agent 正在干活、或者还没有可回顾的内容时，按键只会提示为什么没反应。

## 安装

```bash
pi install npm:pi-recap-next
```

然后 `/reload`。

**模型：** 这一版固定用 DeepSeek 的 `deepseek-flash`（pi 里是 `deepseek/deepseek-flash`），每次最多送 2048 token 的摘录、生成不超过 256 token。没配这个模型时，`Alt+R` 只会提示不可用。

## 改快捷键

在 `~/.pi/agent/keybindings.json` 里加一项，然后 `/reload`：

```json
{ "extensions.recap.toggle": ["alt+r", "ctrl+shift+r"] }
```

可以写一个键、一组键，或者 `[]` 关掉。pi 原有的冲突检查和 `/hotkeys` 列表照常。

## 开发

```bash
npm test
```

离线检查说明见 [docs/recap.md](docs/recap.md)。

## 许可证

MIT
