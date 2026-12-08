<div align="center">

# Wallet Central Admin Vue

**Wallet Central 多链冷热钱包运维管理控制台前端**  
*Web Operations & Asset Auditing Console for Wallet Central*

[![Vue](https://img.shields.io/badge/Vue.js-2.6.12-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white)](https://v2.vuejs.org/)
[![Element UI](https://img.shields.io/badge/Element%20UI-2.15.14-409EFF?style=flat-square)](https://element.eleme.io/)
[![Blockchains](https://img.shields.io/badge/Blockchains-18%20Mainnets-1E90FF?style=flat-square)](#核心视图模块)
[![Node](https://img.shields.io/badge/Node.js-16%20~%2022%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-F59E0B?style=flat-square)](./LICENSE)

[核心引擎 (wallet-central)](https://github.com/dhlyf666666/wallet-central) •
[管理后端 (wallet-central-admin)](https://github.com/dhlyf666666/wallet-central-admin) •
[核心视图模块](#核心视图模块) •
[快速开发与构建](#快速开发与构建)

</div>

---

## 项目简介

**Wallet Central Admin Vue** 是 [Wallet Central](https://github.com/dhlyf666666/wallet-central) 开源多链冷热钱包清结算系统的可视化管理控制台前端，对接后端服务 **[wallet-central-admin](https://github.com/dhlyf666666/wallet-central-admin)**，面向运维与财务团队提供 **18 条主流公链**（`BTC` · `ETH` · `SOL` · `BNB` · `TRX` · `SUI` · `APT` · `TON` · `XRP` · `LTC` · `DOGE` · `POLYGON` · `ARB` · `OP` · `BASE` · `AVAX` · `FIL` · `ALEO`）的资产分户审计、币种合约配置、充提归集流水追踪与业务钩子回调监控。

---

## 核心视图模块

| 路由路径 | 视图组件位置 | 功能说明 |
| --- | --- | --- |
| `/index` | `src/views/index.vue` | 控制台架构总览、18 条公链支持矩阵与核心业务快捷入口 |
| `/wallet/account` | `src/views/wallet/account/index.vue` | 各公链充值地址分户账面余额查询、多维筛选与报表导出 |
| `/wallet/address` | `src/views/wallet/address/index.vue` | 冷钱包分配的 18 链托管充值地址池检索与审计 |
| `/wallet/coin` | `src/views/wallet/coin/index.vue` | 主链原生币（`main`）与合约代币（`token`）精度、确认数、最小归集量配置 |
| `/wallet/deposit` | `src/views/wallet/deposit/index.vue` | 链上充值哈希、转入地址、区块高度与入账/归集状态追踪 |
| `/wallet/withdraw` | `src/views/wallet/withdraw/index.vue` | 提现拉取、离线冷签广播、哈希回推状态监控与人工撤销 |
| `/wallet/collect` | `src/views/wallet/collect/index.vue` | 碎片充值账户向冷钱包归集地址的链上资金汇总记录 |
| `/wallet/transaction` | `src/views/wallet/transaction/index.vue` | 分户充值与归集触发的账变流水与链上手续费核对 |
| `/wallet/transfer` | `src/views/wallet/transfer/index.vue` | 热钱包为代币归集自动派发的主链 Gas 补给台账 |
| `/wallet/notify` | `src/views/wallet/notify/index.vue` | 充值到账钩子 Webhook 投递响应、重试次数与异常重推 |

同时集成完整的系统权限管理（用户、角色、菜单、字典）与运行监控（在线会话、操作审计日志、定时任务、缓存监控）视图。

---

## 快速开发与构建

### 1. 安装依赖

兼容 Node.js 16 / 18 / 20 / 22+（`package.json` 已内置 OpenSSL 3 兼容参数）：

```bash
npm install --legacy-peer-deps
```

### 2. 启动本地开发服务

确保后端 [`wallet-central-admin`](https://github.com/dhlyf666666/wallet-central-admin) 已启动并监听 `8080` 端口（反向代理规则位于 `vue.config.js`）：

```bash
port=1024 npm run dev
```

### 3. 构建生产静态包

```bash
npm run build:prod
```

生产构建产物输出至 `dist/` 目录。

---

## Nginx 生产部署示例

```nginx
server {
    listen       80;
    server_name  wallet-console.example.com;

    root   /var/www/wallet-central-admin-vue/dist;
    index  index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /prod-api/ {
        proxy_set_header Host $http_host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_pass http://127.0.0.1:8080/;
    }
}
```

---

## 开源协议

本项目遵循 **[MIT License](./LICENSE)** 开源协议。
