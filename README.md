# AI 早报

[订阅首页](https://ai-daily.jingxugu.com/) · [直接打开订阅申请](https://ai-daily.jingxugu.com/#subscribe) · [退订申请](https://ai-daily.jingxugu.com/#unsubscribe)

访客使用希望接收早报的邮箱发送申请。页面提供带收件人、主题和正文的邮件草稿，也支持复制到网页版邮箱。打开页面、点击申请或复制内容均不会自动发信。维护者收到邮件后手动处理订阅和退订。

## 维护

- GitHub Pages 从 `main` 分支的 `/docs` 目录发布。自定义域名由 `docs/CNAME` 指定。
- 页面无需构建。运行 `python3 -m http.server 8000 --directory docs` 可以本地预览。
- 修改联系地址时同步更新 `docs/index.html` 中的收件人和备用邮件链接。主题及模板在 `docs/site.js` 中。
- 样刊为固定日期的节选，改写自[橘鸦 AI 早报 · DecoHack](https://decohack.com/ai-daily/2026-12-26/)。更换样刊时需同步修改日期、摘要和出处。
- 运行 `node tools/landscape.mjs` 可重新生成两套山景插画。页面只从本站加载资源，本地存储只记住手动选择的主题。

不要把申请邮件、订阅名单或邮件服务凭据写入仓库。请勿在公开的 Issue 或讨论区提交个人邮箱地址。
