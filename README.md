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

页面里的 Open Graph 地址、规范链接和 sitemap 都指向 `https://kuplo.app/`。macOS 安装包还没有公开地址，页尾只说明 Apple Silicon、macOS 13+ 的安装包会放在那里，没有指向 404 的下载按钮。

## GitHub Pages 预览

预览地址：[https://lonzhijun.github.io/kuplo-landing/](https://lonzhijun.github.io/kuplo-landing/)。

在仓库 Settings → Pages 中，Source 选 Deploy from a branch，分支 `main`，目录 `/`（根目录）。页面里的资源路径是相对路径，所以在这个子路径下也能打开。
