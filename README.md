# BLUESPACE Wholesale

BLUESPACE GLOBAL PTE. LTD 女性饰品批发站前端，基于 Vite + React，包含 50 个批发产品。

## 开发

```bash
npm i
npm run dev
```

生产构建：`npm run build`

商品图片使用 WebP 格式，位于 `public/images/jewelry/`。

## 后台演示入口

访问 `/admin`。

- 账号：`admin@dingxinhub.com`
- 密码：`DingxinHome!2026`

这是前端演示登录，生产环境请改成服务端认证，并把账号密码放入服务器环境变量，不要使用仓库内的默认密码。

## 上线前需要补齐

- 将结算页的 PayPal / Visa / 信用卡演示入口接入实际支付网关与服务器订单接口。
- 在页脚补入公司的真实注册号；当前页面已用占位提示，避免虚构法人信息。
- 将商品示例替换为真实库存、尺寸、材质、运费和退货条件。
- 由当地专业人士审核 17 部分服务条款、隐私、退款与 DMCA 文案后发布。
