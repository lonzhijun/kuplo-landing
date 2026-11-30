# Kuplo

kuplo.app 的静态介绍页。Kuplo 是装在 Mac 上的私信助手：用你已经登录的浏览器，按剧本处理网页私信，拿不准的交回给你。任务、剧本和知识库保存在本机，生成回复所需的相关内容通过用户自己的 API 发送给模型服务商处理。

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

## 页面设计

以「私信交给 Kuplo，时间留给你」为主线。参考 [Typeless](https://www.typeless.com/) 的大尺度黑灰标题、留白和简洁按钮，以及 [Ableton Live](https://www.ableton.com/en/live/) 的照片拼贴、错位构图与鲜明色块。采用白底、黑灰文字与少量钴蓝、黄绿色，保留原有品牌人物。截图直接展示原生应用窗口，移除外层桌面留边、彩色底板与额外套框。达人、私信与知识库演示明确标注为示例资料。

- 页面截图预览使用 WebP；放大预览打开保留的原始 PNG。
- 移动导航、Tab 切换、创作者审核、邀约起草、发送核对和原图弹窗支持键盘操作，遵循减少动态效果设置。
- 下载尚未开放，因此入口指向本仓库 Releases。没有邮件收集后端，不显示虚假的预约成功状态。
- 资料保存在本机；模型推理仍需发送相关内容给 DeepSeek，不承诺离线推理。
- 保持静态网站结构，继续支持 GitHub Pages 子路径与 Cloudflare Pages，无需打包器。

设计过程参考 [unslop](https://heydamir.design/unslop)，作者 Damir Sokolovsky（[@heydamir](https://x.com/heydamir)），CC BY 4.0。


### 首屏图片

`assets/creative-desk.webp` 是通过内置 imagegen 生成的原创工作场景图，用于与真实产品截图拼贴，不代表客户照片或产品界面。原始生成图保留在本机的 generated_images 目录，网站使用优化后的 WebP。

生成提示词：

> Use case: photorealistic-natural. Asset type: editorial photograph used in a creative software website collage. Create a striking candid overhead photograph of a small independent brand's creative working desk: white laminate table, hands arranging a few photographic contact sheets of food and cafe interiors, one cobalt blue paper folder, a vivid pale chartreuse sheet of paper, black felt tip pen, glass of water, and a cropped corner of a silver laptop at the far top right showing only keyboard, no screen. Direct late afternoon sunlight from the left makes crisp architectural shadows. Tight off-center framing, tactile analog photography, believable 35mm film color, contemporary design studio editorial photography, not a stock business meeting. Landscape 3:2. No legible text, no logos, no watermarks, no UI, no borders. The scene should feel human, focused and creative with strong blue and pale chartreuse accents, not beige, no glossy 3D.


## 产品流程演示

演示行为对照 Kuplo 产品源码中的创作者审核与联系、邀约模板、值班和发送核对流程，前端保持静态托管，不访问社交账号、不调用模型或搜索服务。

- **任务交付：**审核资料 → 通过并审核下一位 → 更新短名单和已选对象 → 填品牌事实 → 生成并编辑邀约 → 明确选择平台对应收件箱 → 加入演示待发 → 可取消。CSV 和 Markdown 下载是页面实际生成的文件。
- **来源与边界：**所有人名、账号、粉丝和证据都明确标为示例。未知地区保持未知，不能通过审核；邮箱未找到就留空，不补写互动率或假来源链接。
- **联系状态：**进入队列不会标记已联系。演示队列不会发送真实消息；产品只有在发送成功被确认后才更新已联系。
- **需要你处理：**超出剧本的报价暂停，由用户补充要求或暂不处理。发送结果不确定时显式核对，核对后仍保持暂停，不自动重发。
- **编辑保留：**新增对象不覆盖已编辑草稿，切换情景不丢失回复和人工补充，其他草稿的收件箱选择也会保留。已入队草稿锁定，取消后再编辑。
- **全站去框：**首屏、创作者演示、私信演示、实机画廊、工作浏览器和知识展示全部去掉装饰性外层底板、假窗口栏、圆角套框与投影。输入框、按钮以及放大查看所需的弹窗保留正常控件语义。

### 验证

```sh
npm test
npm run build
```

`tests/demo.test.mjs` 检查未知资料不能通过审核、缺少品牌事实不能起草、收件箱必须对应平台、入队不等于联系、取消、发送核对不重试、CSV 的实际字段和编辑保留。浏览器另行检查真实下载、跨区队列状态、场景切换和桌面/手机排版。
