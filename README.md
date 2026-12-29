# DshContrastTheme

DeepSeek Harness 的主题合集。四套主题，每套都做**高对比 + 护眼**：框架够深、正文够柔。

| 主题 | 基调 | 正文底 | 侧栏 |
| --- | --- | --- | --- |
| **Navy frame** | 机械键盘，暖 | 奶白 `#f6f0e7` | 藏青 `#333d52` |
| **Catppuccin** | Catppuccin Latte / Mocha，冷 | 冷灰白 `#eff1f5` | 深灰蓝 `#4c4f69` |
| **Gruvbox** | Gruvbox Light / Dark，暖棕 | 纸色 `#fbf1c7` | 近黑炭 `#282828` |
| **Original** | DSH 自带 | —— | —— |

「高对比」靠深框架压住浅正文；「护眼」靠正文不用纯白、深色不用纯黑，强调色全部去饱和。

![Navy frame](docs/shots/1-full.png)

## 安装

**插件 → 添加插件**，粘贴 release 资产地址：

```
https://github.com/DouLion/DshContrastTheme/releases/download/v1.3.0/dsh-contrast-theme-1.3.0.tgz
```

升级就是换个版本号重装。本地开发可以直接选目录。

## 切换主题

装好后 **设置 → 通用** 里多一行「主题」，下拉框列出现在合集里的所有主题。切换**即时生效，不用刷新页面**。选择记在 `localStorage` 的 `dsh-contrast-theme` 键里。

> 为什么不用插件行的 `config`：Client 模块拿不到自己那行的配置，`apply(ctx, config)` 收到的 `config` 恒为 `{}`。这一点实测过，所以选择走 `localStorage`。

## 三套配色

### Navy frame

奶白主键帽 + 藏青大键 + 正红 / 姜黄 / 薄荷绿点缀。借鉴的是**配色语法**，不是键帽形状：奶白是**面**，藏青是**框**，三原色是**点**——各只占一两处，铺开就俗。

| 键盘部件 | 用途 | 色值 |
| --- | --- | --- |
| 奶白主键帽 | 会话正文、卡片、浮层 | `#f6f0e7` / `#fcf8f2` |
| 藏青大键 | 侧栏整列、标题栏条、主按钮 | `#333d52` / `#414d66` |
| 正红方向键 | 错误、危险操作、侧栏选中竖条、关闭按钮 | `#c0392b` / `#d9604f` |
| 姜黄空格 | 焦点环、警告、鲸标、新版本胶囊、最大化按钮 | `#d9a32e` / `#e9b949` |
| 薄荷绿 ESC | 成功状态、差异新增、运行中的活动胶囊、最小化按钮 | `#3e8e6e` / `#6fc49b` |
| 炭灰机身 | 代码块、工具提示、Toast | `#2e3033` / `#33383f` |

### Catppuccin

Catppuccin 官方的 Latte / Mocha。浅色那半是护眼浅色的教科书：冷灰白底代替纯白，pastel 强调色代替荧光色；深色那半是 Mocha，侧栏用全场最深的 crust。

![Catppuccin](docs/shots/4-catppuccin.png)

| 角色 | Latte（浅） | Mocha（深） |
| --- | --- | --- |
| 正文底 | `#eff1f5` | `#1e1e2e` |
| 侧栏 | `#4c4f69` | `#11111b` |
| 主文字 | `#4c4f69` | `#cdd6f4` |
| 链接 | `#1e66f5` | `#89b4fa` |
| 品牌 | `#8839ef` | `#cba6f7` |
| 成功 / 警告 / 错误 | `#40a02b` / `#fe640b` / `#d20f39` | `#a6e3a1` / `#fab387` / `#f38ba8` |

### Gruvbox

Gruvbox 官方的 Light / Dark。和 Catppuccin 正好相反的方向：暖棕复古，正文是旧纸张的 `#fbf1c7`，深色是暖炭灰 `#282828`，侧栏压到 `#1d2021`。

![Gruvbox](docs/shots/5-gruvbox.png)

| 角色 | Light | Dark |
| --- | --- | --- |
| 正文底 | `#fbf1c7` | `#282828` |
| 侧栏 | `#282828` | `#1d2021` |
| 主文字 | `#3c3836` | `#ebdbb2` |
| 链接 | `#076678` | `#83a598` |
| 品牌 | `#8f3f71` | `#d3869b` |
| 成功 / 警告 / 错误 | `#79740e` / `#af3a03` / `#9d0006` | `#b8bb26` / `#fe8019` / `#fb4934` |

## 它做了什么

### 1. 深框架 + 柔正文

侧栏整列刷成主题色的深框架，标题栏条同步。正文保持柔和，护眼那层不受影响。

![侧栏](docs/shots/3-sidebar.png)

### 2. 框架上的墨色作用域

侧栏刷深之后，一个全局文字 token 会同时压住浅正文和深侧栏——深色字在深侧栏上看不见。

所以浅色墨色不是全局改的，而是**声明在子树上**：

- `[class*="sidebarCol"]` —— 侧栏整列，含字标、页脚、从它弹出的菜单；
- `[data-windows-menu]` —— 桌面壳用 `attachShadow({mode:"open"})` 挂在 `body` 上的标题栏菜单，自定义属性会穿透 shadow 边界继承；
- `[style*="--dsw-specific-sidebar-fill"]` —— 桌面壳用来给原生标题栏按钮取色的隐藏探针。

浅色填充的控件（如「新会话」胶囊）在同一子树里把墨色改回来，浅色 / 深色各一份，避免浅字压浅底。

代码块同理：深框架主题在**两种**配色下都把代码面板刷深，而基础样式里的墨色跟「外观」走，浅色外观下就是深墨色——黑字压深底。所以代码面板子树（`.md-code-block` 与工具代码块 `[data-diff]` / `[data-read]`）由 `client.frame.js` 的 `codeBlockInk()` 重新声明一份奶油色墨色与对应的语法配色。

标题栏「应用」「编辑」点开后的下拉是 Electron 原生菜单，不在 DOM 里，CSS token 够不着；Electron 也没提供改菜单背景色的接口（`Menu.setHighlightColors` 只改悬停高亮）。它只能跟浅 / 深两档，所以菜单颜色跟着「设置 → 外观」走，不跟主题：外观浅色是白菜单，外观深色是黑菜单。

### 3. 三原色窗口按钮

Windows 的 `titleBarOverlay` 只接受**一个** `symbolColor`，三个按钮共用一个颜色，API 层面无法分别上色。

做法是：把原生符号的两个通道都置为 `transparent`，再在网页层用 `position: fixed` 画三个字形钉在右上角，`pointer-events: none` 让点击穿透给原生按钮。

位置按 125% 缩放实测对齐：三格各 46 CSS px，右起中心 23 / 69 / 115 px，垂直中心 20 px。

每套主题用自己的强调色给这三个按钮上色。

![窗口按钮](docs/shots/6-window-buttons.png)

### 4. 活动胶囊

会话面板的开关按钮在有活儿跑的时候显示主题的成功色——它那个跑动时的边框流光用的是 `currentColor`，所以光也是同色的。空着就回到灰，语义不丢。

## 加一套主题

`client.theme-<name>.js` 里写一张角色表，`client.roles.js` 把它展开成完整的 token 映射：

```js
const TOKENS = buildTokens({
  field: pair('#eff1f5', '#1e1e2e'),      // 正文底，护眼的那层
  frame: pair('#4c4f69', '#11111b'),      // 侧栏
  text: pair('#4c4f69', '#cdd6f4'),
  error: pair('#d20f39', '#f38ba8'),
  // …
})
```

然后 `client.themes.js` 里 `deps` 加一行、`require` 一行、`THEMES` 加一项，跑 `node scripts/check-themes.mjs`。入口 `client.js` 不用动。

深色框架 + 浅色墨色那套机制在 `client.frame.js` 里，新主题直接复用。

## 覆盖范围

背景与层级、边框、品牌色、文字三档、链接、按钮（主 / 幽灵 / 浮起 / 信息 / 工具栏）、
交互悬停、卡片、状态色（错误 / 成功 / 警告 / 空闲 / 完成）、Markdown 代码块与行内代码、
滚动条、工具提示、Toast、悬停卡片、菜单、选择器、输入框、侧栏、图表、JSON 树、
插图、代码差异与文件差异、开关、外观选择块、气泡与回合触发器。

## 已知未验证

- 深色模式下的侧栏墨色作用域与三原色窗口按钮未实测——切换主题需要操作宿主窗口。
- 窗口按钮的点击未自动化验证：PostMessage 到不了 DWM 的非客户区，那次测试是假阴性。
- 设置页里那行选择器的**渲染**未截图验证（槽位注册已确认 active）。

## 许可

Apache-2.0
