# 对比度主题合集

DeepSeek Harness 的主题合集。四套主题，每套都做**高对比 + 护眼**：框架够深、正文够柔。

## 主题

| 主题 | 基调 | 正文底 | 侧栏 |
| --- | --- | --- | --- |
| Navy frame | 机械键盘，暖 | 奶白 `#f6f0e7` | 藏青 `#333d52` |
| Catppuccin | Catppuccin Latte / Mocha，冷 | 冷灰白 `#eff1f5` | 深灰蓝 `#4c4f69` |
| Gruvbox | Gruvbox Light / Dark，暖棕 | 纸色 `#fbf1c7` | 近黑炭 `#282828` |
| Original | DSH 自带 | —— | —— |

「高对比」靠深框架压住浅正文；「护眼」靠正文不用纯白、深色不用纯黑，强调色全部去饱和。

## 切换

**设置 → 通用** 里有一行「主题」，下拉框列出现在合集里的所有主题。切换即时生效，不用刷新页面。选择记在 `localStorage` 的 `dsh-contrast-theme` 键里。

## 每套主题的两个变体

DSH 的 token 是浅色 / 深色成对的，所以每套主题都带两个变体：

| 主题 | light 变体 | dark 变体 |
| --- | --- | --- |
| Navy frame | 奶白 `#f6f0e7` + 藏青 `#333d52` | 深炭 `#1e2127` + 更深 `#191c21` |
| Catppuccin | Latte `#eff1f5` + `#4c4f69` | Mocha `#1e1e2e` + `#11111b` |
| Gruvbox | Light `#fbf1c7` + `#282828` | Dark `#282828` + `#1d2021` |

## 共用机制

三套深色框架主题共用 `client.frame.js`：

- **墨色作用域** —— 浅色墨色声明在 `[class*="sidebarCol"]` 与 `[data-windows-menu]` 上，自定义属性穿透 shadow 边界继承
- **三原色窗口按钮** —— 原生符号转透明，网页层自绘，位置按 125% 缩放实测
- **活动胶囊** —— 跑动时用主题的成功色，边框流光跟随 `currentColor`

## 加一套主题

写一张角色表交给 `buildTokens()`，再复用 `client.frame.js`。角色表与 token 的对应关系见仓库的 `AGENTS.md`。
