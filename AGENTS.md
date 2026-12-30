# AGENTS.md

给在这个仓库里干活的人与 agent 的说明。先读 `README.md` 了解它是什么，再读这一份了解怎么改。

## 它是什么

一个 DeepSeek Harness（DSH）的**主题合集**包。DSH 的界面由一层别名 token 驱动，这个包通过主题的 `overrideTokens` 接口叠一层覆盖，把界面换成机械键盘的配色。

**借鉴的是配色语法，不是键帽形状**：奶白是**面**，藏青是**框**，正红 / 姜黄 / 薄荷绿是**点**——各只占一两处，铺开就俗。

## 目录

| 路径 | 作用 |
| --- | --- |
| `index.js` | Host 半边。只提供一个可被插入的行，本身不画任何东西 |
| `client.js` | Client 入口。解析选中的主题，套用它的 token / 样式 / DOM；并在「设置 → 通用」注册主题选择器 |
| `client.palette.js` | 共用调色板。所有主题都从这儿取色，不自己造颜色 |
| `client.roles.js` | **角色 → token 映射**。主题只写一张角色表，这里展开成 ~150 条 token |
| `client.frame.js` | **深框架机制**。浅色墨色作用域、窗口按钮、活动胶囊——新主题直接复用 |
| `client.themes.js` | 主题注册表。列出有哪些主题、按什么顺序、默认哪个 |
| `client.theme-*.js` | 一个主题一个文件。角色表 + 复用 `client.frame.js` |
| `cordis.patch.yml` | 插入插件行 |
| `locale/*.json` | 插件管理器显示的标题与描述 |
| `docs/DETAIL.md` | 插件详情页 |
| `docs/shots/` | README 与详情页引用的截图 |
| `scripts/check-themes.mjs` | 主题注册表一致性检查，打包前必跑 |

## 加一个主题

1. 复制 `client.theme-original.js` 当模板，改名成 `client.theme-<name>.js`
2. 里面 `chunk:` 与文件名一致，`id:` 用小写短横线
3. 写一张角色表，交给 `buildTokens()`；`deps` 里加 `./client.roles.js` 与 `./client.frame.js`
4. 深色框架的主题再调 `frame.frameStyle()` 与 `frame.mountCaptions()`
5. 在 `client.themes.js` 里 `deps` 加一行、`require` 一行、`THEMES` 数组加一项
6. 跑 `node scripts/check-themes.mjs`

**不要**在 `client.js` 里加主题，也**不要**手写 ~150 条 token —— 那是 `client.roles.js` 的活。

选择器会自动跟上：它直接遍历 `THEMES`，不需要额外登记。

### 角色表长什么样

| 角色 | 含义 |
| --- | --- |
| `field` / `fieldHi` / `fieldLow` / `fieldDeep` | 正文底与它的上下层。**护眼的那层就是 `field`** |
| `frame` / `frameDeep` | 侧栏与标题栏条 |
| `text` / `textSoft` / `textMute` / `textFaint` | 正文上的文字三档 |
| `error` / `warn` / `success` / `info` | 状态色 |
| `brand` / `gold` / `teal` | 强调色。`gold` 兼作焦点环与选中 |
| `code` / `codeBanner` | 代码块 |
| `menu` | 菜单、工具提示、Toast |
| `border` / `borderFaint` / `borderStrong` | 细线，rgba 字符串 |
| `hover` / `hoverStrong` | 悬停底色 |

每个角色都是 `{ light, dark }` 成对，所以一套主题同时服务浅色与深色。

深色框架的主题还要给 `client.frame.js` 一份 `ink`：`{ base, soft, mute, faint, dark, link, solid, scroll*, card, menu, creamLight, creamDark }`。

## 硬约束（踩过的坑）

### Client 半边的求值环境

`client.js` 与 `client.*.js` 由 DSH 的模块系统在 realm 里求值，**不是原生 ES 模块**：

- **不能用 `import` 语句**，只能用 `require('./client.<name>.js')`
- 被 `require` 的文件必须以 `client.<name>.js` 命名，并在请求方的 `deps` 里登记
- 每个 chunk 自己也要 `window.__ModuleLoader__.load({ id, chunk, factory })` 注册
- `id` 是**包名**（`dsh-contrast-theme`），不是主题 id

### 侧栏的墨色必须作用域化

侧栏刷成藏青后，一个全局文字 token 会同时压住奶白正文和藏青侧栏——深色字在藏青上看不见。

所以浅色墨色**不是全局改的**，而是声明在子树上：

- `[class*="sidebarCol"]` —— 侧栏整列，含字标、页脚、从它弹出的菜单
- `[data-windows-menu]` —— 桌面壳用 `attachShadow({mode:"open"})` 挂在 `body` 上的标题栏菜单；自定义属性**穿透 shadow 边界**继承
- `[style*="--dsw-specific-sidebar-fill"]` —— 桌面壳用来给原生标题栏按钮取色的隐藏探针

奶油色填充的控件（如「新会话」胶囊）在同一子树里把墨色改回深色，避免浅字压浅底。

### 代码面板的墨色也要作用域化

基础样式只在 `:root` 上声明 `--shiki-foreground: var(--dsw-alias-label-primary)`，而 `--dsw-alias-label-primary` 是声明在 `body` 上的——`:root` 上取不到，这个声明在计算值时失效，代码块文字实际继承 `.block` 的墨色（跟「外观」走）。所以只要主题把代码面板刷得跟基础配色不一致，墨色就得自己管：

- 深框架主题在**两种**外观下都把代码面板刷深，浅色外观下基础墨色还是深墨色 → 黑字压深底；
- `client.frame.js` 的 `codeBlockInk({ light, dark })` 在代码面板子树重声明 `--dsw-alias-label-*` 与 `--shiki-*`（含语法配色）；
- 子树的稳定入口是 `.md-code-block`（markdown 代码块）与各工具卡根节点上的 data 属性：`[data-diff]`、`[data-read]`、`[data-terminal]`（运行命令）、`[data-search]`、`[data-web]`。**新增代码类卡片记得补进 `CODE_SURFACES`**，否则会重现黑字压深底；
- 面板是浅色还是深色，由 `surface: 'light' | 'dark'` 决定用哪套语法配色，别在主题文件里手写 `--shiki-*`。

### 标题栏的原生弹出菜单（改不了，别在这里折腾）

「应用 / 编辑」点开的下拉是 Electron 原生 `Menu.popup`，不在 DOM 里，**CSS token 改不了它的颜色**；Electron 也没有改菜单背景色的接口（`Menu.setHighlightColors` 只改悬停高亮）。桌面 preload 只把 `html[data-ds-theme-source]` 镜像到 `nativeTheme.themeSource`，所以它只跟浅 / 深两档，即跟「设置 → 外观」，不跟主题。

2026-12-29 试过把 `data-ds-theme-source` 钉成 `dark` 来让它变深色，视觉上是纯黑，被否掉了；代码已回退。**不要再钉**：一是黑得难看，二是外观选「跟随系统」时会翻转 `prefers-color-scheme`，跟 DSH 主题运行时的 system 分支互相打架。

**不要**用哈希类名选择器。CSS module 的类名在运行时才哈希，`[class*="sidebarCol"]` 这种子串匹配才稳。

### 三原色窗口按钮

Windows 的 `titleBarOverlay` 只接受**一个** `symbolColor`，三个按钮共用一个颜色，API 层面无法分别上色。

做法：把原生符号的两个通道都置为 `transparent`，再在网页层用 `position: fixed` 画三个字形钉在右上角，`pointer-events: none` 让点击穿透给原生按钮。

位置按 125% 缩放实测对齐：三格各 46 CSS px，右起中心 23 / 69 / 115 px，垂直中心 20 px。**改 DPI 或改标题栏高度要重新量。**

### 主题选择走 localStorage，不走行 config

**Client 模块拿不到自己那行的 `config`** —— `apply(ctx, config)` 收到的 `config` 是 `{}`。这一点实测过：在入口里把收到的 config 打到页面上，永远是空对象。

所以选择存在 `localStorage` 的 `dsh-contrast-theme` 键里，选择器在「设置 → 通用」注册一行（`settings.general.item` 槽位），改完立刻重新套用，**不需要刷新页面**。

**不要**在 `index.js` 里加 `Config`  schema 去做选择器 —— 那会做出一个点了没反应的下拉框。Host 半边保持空实现。

### 主题注册表只有一份

`client.themes.js` 是主题清单的唯一来源：`deps`、`require`、`THEMES` 三处必须同步。`scripts/check-themes.mjs` 会校验它们与 `client.theme-*.js` 文件是否对得上——**加主题后必跑**。

## 验证

```bash
node scripts/check-themes.mjs          # 注册表与主题文件一致性
node --check client.js                 # 语法（每个 .js 都该过）
```

装到本地 DSH 里看效果：

1. **插件 → 添加插件**，选这个目录
2. **设置 → 外观** 保持你惯用的浅色或深色
3. **设置 → 通用** 里应该有一行「主题」，带一个下拉框
4. 切到 `original`，界面应当**完全回到默认**——这是「原始配置可以用」的验收标准
5. 切回 `navy-frame`，应当立刻恢复，**不需要刷新**

## 发布

**提交推送和发版分开**：改完就 `git add -A && git commit && git push`（这一步自己决定，不用问）；
**`npm pack`、打 tag、`gh release create` 必须等用户确认后才能做**，不要在同一轮里顺手发出去。

用户确认后的发版流程（`vX.Y.Z` 是版本号）：

```bash
# 1. 改 package.json 的 version（未确认前不要动版本号）
# 2. 跑检查
node scripts/check-themes.mjs
# 3. 打包（产出 dsh-contrast-theme-X.Y.Z.tgz）
npm pack
# 4. 提交版本号并打标签
git add -A && git commit -m "Release vX.Y.Z"
git tag vX.Y.Z && git push origin master --tags
# 5. 建 release 并上传 tgz
gh release create vX.Y.Z dsh-contrast-theme-X.Y.Z.tgz --generate-notes
```

本地开发时插件是 link 安装的，改完 `client.*.js` 只需提交推送 + 让页面重新加载（Ctrl+R）即可验证，
**不需要**为了验证去打包发版。

安装与升级都走 release 资产：

```
https://github.com/DouLion/DshContrastTheme/releases/download/vX.Y.Z/dsh-contrast-theme-X.Y.Z.tgz
```

在 DSH 里 **插件 → 添加插件** 粘贴这个 URL 即可安装；升级就是换个版本号重装。

## 已知未验证

- **深色模式**下的侧栏墨色作用域与三原色窗口按钮未实测——切换主题需要操作宿主窗口
- **窗口按钮的点击**未自动化验证：PostMessage 到不了 DWM 的非客户区，那次测试是假阴性

## 约定

- 提交信息用英文，正文说清**为什么**，不重复 diff 里看得见的东西
- 一个提交只做一件事
- 改配色改 `client.palette.js` 或对应主题文件，**不要**在 `client.js` 里硬编码颜色
- 新增文件记得同步 `package.json` 的 `files` 与 `exports`
