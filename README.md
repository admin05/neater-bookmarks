# Neater Bookmarks

Forked from [Neater Bookmarks](https://github.com/evanshultz/neater-bookmarks). The original project, [Neat Bookmarks](https://github.com/cheeaun/neat-bookmarks), was created by [Lim Chee Aun](https://github.com/cheeaun), and later maintained by [evanshultz](https://github.com/evanshultz).

Thanks to all of the original contributors for their excellent work.

## Why This Fork Exists

The original extension no longer works reliably on **Chrome 148+**, and Chrome 150 may fail to load it even when launched with Manifest V2 compatibility switches, because:

- Chrome continues to remove and restrict Manifest V2 extension support
- Legacy extension APIs such as `chrome.extension.onRequest/sendRequest`, `chrome.tabs.getSelected`, and `chrome.app.getDetails` have been removed
- The old `chrome://favicon/` resource is no longer available directly to extensions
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
- Uses Chrome's extension-only `_favicon` cache instead of making an external request for every bookmark icon
- Loads only the root and expanded bookmark folders when the popup opens
- Paints the popup before restoring expanded folders, then renders large folders in 100-item batches
- Restores the saved scroll position after progressive folder loading completes
- Restores the last search after the popup's first paint without loading expanded folders in parallel
- Batches search-result parent lookups and ignores stale search responses
- Replaced deprecated `<command>` elements with `<button>` elements
- Updated obsolete APIs such as `scrollByLines` and `mousewheel` to standard equivalents
- Keeps permissions narrow and avoids broad `<all_urls>` host access
- Fixed implicit global variables and related compatibility issues

## 中文说明

基于 [Neater Bookmarks](https://github.com/evanshultz/neater-bookmarks) 修改，原作者 [Lim Chee Aun](https://github.com/cheeaun) 创建了原始项目 [Neat Bookmarks](https://github.com/cheeaun/neat-bookmarks)，[evanshultz](https://github.com/evanshultz) 维护了后续版本。

感谢以上所有贡献者的出色工作。

## 为什么有这个分支

原项目在 **Chrome 148+** 下不再可用，Chrome 150 后即使使用保留 MV2 开关的启动器也可能无法稳定加载，因为：

- Chrome 持续移除和限制 Manifest V2 扩展支持
- `chrome.extension.onRequest/sendRequest`、`chrome.tabs.getSelected`、`chrome.app.getDetails` 等旧版扩展 API 已被移除
- 旧版 `chrome://favicon/` 资源已不能由扩展直接访问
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
- 使用 Chrome 扩展专用的 `_favicon` 本地缓存，不再为每个书签图标请求外部服务
- 弹窗打开时只加载根目录和已展开的书签文件夹
- 先显示弹窗再恢复展开目录，大目录按每批 100 项渐进渲染
- 渐进加载完成后再恢复上次的滚动位置和所打开文件夹
- 弹窗首屏显示后恢复上次搜索，并避免同时加载展开目录
- 批量查询搜索结果的父目录，并忽略已过期的搜索响应
- 废弃的 `<command>` 元素替换为 `<button>`
- `scrollByLines`、`mousewheel` 等过时 API 升级为标准写法
- 权限保持最小化，不申请宽泛的 `<all_urls>` 主机访问权限
- 修复隐式全局变量等代码问题

## License

MIT License
