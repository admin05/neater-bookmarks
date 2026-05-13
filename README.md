# Neater Bookmarks

基于 [Neater Bookmarks](https://github.com/evanshultz/neater-bookmarks) 修改，原作者 [Lim Chee Aun](https://github.com/cheeaun) 创建了原始项目 [Neat Bookmarks](https://github.com/cheeaun/neat-bookmarks)，[evanshultz](https://github.com/evanshultz) 维护了后续版本。

感谢以上所有贡献者的出色工作。

## 为什么有这个分支

原项目在 **Chrome 148+** 下不再可用，因为：

- Chrome 移除了对 Manifest V2 扩展的默认支持
- `chrome.extension.onRequest/sendRequest`、`chrome.tabs.getSelected`、`chrome.app.getDetails` 等旧版扩展 API 已被移除
- `chrome://favicon/` 内部资源已禁用
- 废弃的 `<command>` 等 HTML 元素不再受支持

本分支在不迁移到 Manifest V3 的前提下做了最小兼容修复，使扩展能在启用了 MV2 支持的 Chrome 148+ 中继续运行。

## 安装

1. 打开 Chrome，访问 `chrome://extensions/`
2. 开启右上角的"开发者模式"
3. 点击"加载已解压的扩展程序"，选择本项目目录

> **注意**：Chrome 148+ 已默认禁用 Manifest V2 扩展，请使用以下命令启动 Chrome：
>
> ```bash
> open -a "Google Chrome" --args --disable-features=ExtensionManifestV2Unsupported,ExtensionManifestV2Disabled
> ```

## 修改内容

- 替换已移除的扩展 API：`runtime.onMessage` / `runtime.sendMessage` / `tabs.query`
- 图标改用 Google 公共 favicon 服务替代 `chrome://favicon/`
- 废弃的 `<command>` 元素替换为 `<button>`
- `scrollByLines`、`mousewheel` 等过时 API 升级为标准写法
- 移除不必要的 `<all_urls>` 和 `chrome://favicon/` 权限
- 修复隐式全局变量等代码问题

## License

MIT License
