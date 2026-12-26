# AI 早报

[订阅首页](https://ai-daily.jingxugu.com/) · [订阅申请](https://ai-daily.jingxugu.com/#subscribe) · [退订申请](https://ai-daily.jingxugu.com/#unsubscribe)

订阅者在网站填写自己的邮箱并提交。服务端通过 Mailjet 通知维护者。维护者核对申请后，在独立审核页面同意或拒绝。只有已批准的邮箱才会加入每日发送名单。退订仍通过原订阅邮箱发信办理。

## 维护

- GitHub Pages 从 `main` 分支的 `/docs` 目录发布。自定义域名由 `docs/CNAME` 指定。
- 页面无需构建。运行 `python3 -m http.server 8000 --directory docs` 可以本地预览。线上接口只允许正式 HTTPS 来源，测试时请模拟接口响应。
- 页面不会在浏览器内保存申请邮箱。只将手动选择的主题写入本地存储。不要把申请记录、订阅名单、审核链接或邮件服务凭据写入仓库。
- 样刊为固定日期的节选，改写自[橘鸦 AI 早报 · DecoHack](https://decohack.com/ai-daily/2026-12-26/)。更换样刊时需同步修改日期、摘要和出处。
- 运行 `node tools/landscape.mjs` 可重新生成两套山景插画。
