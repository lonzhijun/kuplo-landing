# Kuplo

kuplo.app 的静态介绍页。Kuplo 是给品牌和商家的 Mac 红人营销 Agent，帮助用户策划活动、筛选红人、发送邀约和跟进私信。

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

首页按策划、找人、邀约和跟进介绍产品。选择步骤或按方向键切换截图。「需要你处理」说明哪些对话会暂停等待用户确认。

首页工位和功能预览使用 Kuplo 项目的合成演示界面，找人页面来自 Kuplo 仓库的 docs/images/kuplo-search.png。不要用生产对话或客户资料替换演示内容。

修改首页时同步核对 index.html 的默认中文、site.js 的中英文、分享预览 assets/agent.png 和下载入口。资源使用相对路径，兼容 GitHub Pages 子路径和 Cloudflare Pages。
