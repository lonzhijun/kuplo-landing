# Kuplo

kuplo.app 的静态介绍页。Kuplo 是装在 Mac 上的私信助手：用你已经登录的浏览器，按剧本处理网页私信，拿不准的交回给你。界面、任务、剧本、知识库和工作浏览器都留在本机。

这个仓库就是网站本身，没有构建步骤。

## 本地预览

在仓库根目录启动任意静态服务器，然后打开它给出的地址。例如：

```sh
python3 -m http.server 8741
```

浏览器访问 `http://127.0.0.1:8741`。

## 部署到 Cloudflare Pages

1. 把这个仓库连接到 Cloudflare Pages。
2. 构建命令留空，或填 `exit 0`。
3. 输出目录填 `/`（仓库根目录）。框架预设选 None。
4. 生产分支按你的仓库设置。自定义域名绑到 `kuplo.app`。

页面里的 Open Graph 地址、规范链接和 sitemap 都指向 `https://kuplo.app/`。首页与下载页从 lonzhijun/Kuplo 的 GitHub 最新正式发布读取版本。下载页优先匹配 Apple Silicon DMG，接口不可用时按钮指向 releases/latest。

## GitHub Pages 预览

预览地址：[https://lonzhijun.github.io/kuplo-landing/](https://lonzhijun.github.io/kuplo-landing/)。

在仓库 Settings → Pages 中，Source 选 Deploy from a branch，分支 `main`，目录 `/`（根目录）。页面里的资源路径是相对路径，所以在这个子路径下也能打开。

## 页面设计

主线是「私信，有人值班了」：把 Kuplo 讲成一位住在 Mac 上的同事，按「它的一天 → 剧本 → 交还给你 → 本机 → 问答 → 夜班」展开。

- 视觉直接取自 Kuplo 应用本身：白底、`#1B1B1A` 文字、钴蓝 `#2F62D8` 点缀、Instrument Serif + Noto Serif SC 标题，以及应用自带的值班小人插画（`assets/art/`）。
- `images/app/` 里的截图全部来自 Kuplo 0.2.19 的一个全新空白实例（`KUPLO_HOME` 指向空目录，没有任何用户数据），首页输入框里那句任务是手动输入、未发送的。只隐藏了「尚未保存模型密钥」的提示条，即配置完成后的样子。
- 「交还给你」列出的条件、「常见情况」节选，均摘自应用新装时自带的值班手册和剧本，不是营销虚构。
- 支持键盘操作剧本 Tab、移动端菜单，遵循减少动态效果设置；无构建步骤，继续兼容 GitHub Pages 子路径和 Cloudflare Pages。
- 发布时同步核对中英文 site.js、HTML 默认文案、截图和 changelog.html。
