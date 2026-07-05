# Neater Bookmarks

Forked from [Neater Bookmarks](https://github.com/evanshultz/neater-bookmarks). The original project, [Neat Bookmarks](https://github.com/cheeaun/neat-bookmarks), was created by [Lim Chee Aun](https://github.com/cheeaun), and later maintained by [evanshultz](https://github.com/evanshultz).

Thanks to all of the original contributors for their excellent work.

## Why This Fork Exists

The original extension no longer works reliably on **Chrome 148+**, and Chrome 150 may fail to load it even when launched with Manifest V2 compatibility switches, because:

- Chrome continues to remove and restrict Manifest V2 extension support
- Legacy extension APIs such as `chrome.extension.onRequest/sendRequest`, `chrome.tabs.getSelected`, and `chrome.app.getDetails` have been removed
- The internal `chrome://favicon/` resource is no longer available to extensions
- Deprecated HTML elements such as `<command>` are no longer supported

This fork has been migrated to Manifest V3 while preserving the original bookmark popup, search, context menus, options page, and omnibox search behavior, so it can continue to run on Chrome 150+.

## Installation

1. Open Chrome and go to `chrome://extensions/`.
2. Enable "Developer mode" in the top-right corner.
3. Click "Load unpacked" and select this project directory.

You no longer need a Manifest V2-specific Chrome launcher or extra MV2 startup flags.

## Changes

- Replaced removed extension APIs with `runtime.onMessage`, `runtime.sendMessage`, and `tabs.query`
- Migrated to Manifest V3 with `action`, a service worker background script, and `chrome.storage.local`
- Replaced `chrome://favicon/` with Google's public favicon service
- Replaced deprecated `<command>` elements with `<button>` elements
- Updated obsolete APIs such as `scrollByLines` and `mousewheel` to standard equivalents
- Removed unnecessary `<all_urls>` and `chrome://favicon/` permissions
- Fixed implicit global variables and related compatibility issues

## 中文说明

基于 [Neater Bookmarks](https://github.com/evanshultz/neater-bookmarks) 修改，原作者 [Lim Chee Aun](https://github.com/cheeaun) 创建了原始项目 [Neat Bookmarks](https://github.com/cheeaun/neat-bookmarks)，[evanshultz](https://github.com/evanshultz) 维护了后续版本。

感谢以上所有贡献者的出色工作。

## 为什么有这个分支

原项目在 **Chrome 148+** 下不再可用，Chrome 150 后即使使用保留 MV2 开关的启动器也可能无法稳定加载，因为：

- Chrome 持续移除和限制 Manifest V2 扩展支持
- `chrome.extension.onRequest/sendRequest`、`chrome.tabs.getSelected`、`chrome.app.getDetails` 等旧版扩展 API 已被移除
- `chrome://favicon/` 内部资源已禁用
- 废弃的 `<command>` 等 HTML 元素不再受支持

本分支已迁移到 Manifest V3，并保留原有书签弹窗、搜索、右键菜单、选项页和 omnibox 搜索能力，使扩展能在 Chrome 150+ 中继续运行。

## 安装

1. 打开 Chrome，访问 `chrome://extensions/`
2. 开启右上角的"开发者模式"
3. 点击"加载已解压的扩展程序"，选择本项目目录

不再需要使用 Manifest V2 专用启动器或额外的 MV2 启动参数。

## 修改内容

- 替换已移除的扩展 API：`runtime.onMessage` / `runtime.sendMessage` / `tabs.query`
- 迁移到 Manifest V3：`action`、service worker 后台脚本、`chrome.storage.local`
- 图标改用 Google 公共 favicon 服务替代 `chrome://favicon/`
- 废弃的 `<command>` 元素替换为 `<button>`
- `scrollByLines`、`mousewheel` 等过时 API 升级为标准写法
- 移除不必要的 `<all_urls>` 和 `chrome://favicon/` 权限
- 修复隐式全局变量等代码问题

## License

MIT License
