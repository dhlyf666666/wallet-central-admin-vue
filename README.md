<div align="center">

<img src="./docs/assets/hero-banner.svg" alt="Wallet Central Console Banner" width="100%" />

<br/>

[![Vue.js](https://img.shields.io/badge/Vue.js-2.6.12-4FC08D?style=for-the-badge&logo=vuedotjs&logoColor=white)](https://v2.vuejs.org/)
[![Element UI](https://img.shields.io/badge/Element%20UI-2.15.14-409EFF?style=for-the-badge)](https://element.eleme.io/)
[![Mainnets](https://img.shields.io/badge/Mainnets-18%20Chains-0EA5E9?style=for-the-badge)](#功能页面一览)
[![Node.js](https://img.shields.io/badge/Node.js-16%20~%2022%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-MIT-F59E0B?style=for-the-badge)](./LICENSE)

<p align="center">
  <b>面向交易所、加密支付网关与 Web3 托管团队的 18 链资产审计与清结算可视化运营工作台。</b>
</p>

<p align="center">
  <a href="https://github.com/dhlyf666666/wallet-central">核心清结算引擎 (wallet-central)</a> ·
  <a href="https://github.com/dhlyf666666/wallet-central-admin">管理中台后端 (wallet-central-admin)</a> ·
  <a href="#功能页面一览">功能页面</a> ·
  <a href="#快速开发与生产部署">快速启动</a>
</p>

</div>

---

## 工作台亮点

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🧭 18 条主流公链一屏统管</h3>
      <p>统一管理 <code>BTC</code>、<code>ETH</code>、<code>SOL</code>、<code>BNB</code>、<code>TRX</code>、<code>SUI</code>、<code>APT</code>、<code>TON</code>、<code>XRP</code>、<code>LTC</code>、<code>DOGE</code>、<code>POLYGON</code>、<code>ARB</code>、<code>OP</code>、<code>BASE</code>、<code>AVAX</code>、<code>FIL</code>、<code>ALEO</code> 的币种参数与托管资产，内置字典标签色彩分级，跨链对账一目了然。</p>
    </td>
    <td width="50%" valign="top">
      <h3>🔍 充提归集全生命周期追踪</h3>
      <p>从用户充值入账、分户余额变更、热钱包自动垫付 Gas、碎片资金归集到提现冷签广播与 Webhook 回调投递，全链条哈希、区块高度与状态码实时可查可导出。</p>
    </td>
  </tr>
</table>

---

## 功能页面一览

| 路由地址 | 核心组件 | 运营职责说明 |
| --- | --- | --- |
| `/index` | `src/views/index.vue` | 系统技术栈全景、18 条已接入公链矩阵展示与核心业务快捷入口 |
| `/wallet/account` | `src/views/wallet/account/index.vue` | 各公链充值地址分户账面余额检索、多条件过滤与财务 Excel 导出 |
| `/wallet/address` | `src/views/wallet/address/index.vue` | 冷钱包分配的 18 链托管充值地址池列表与创建时间审计 |
| `/wallet/coin` | `src/views/wallet/coin/index.vue` | 主链原生币（`main`）与合约代币（`token`）精度、确认块数、最小归集量配置 |
| `/wallet/deposit` | `src/views/wallet/deposit/index.vue` | 链上充值哈希、来源/目标地址、区块高度、入账状态与归集标记查询 |
| `/wallet/withdraw` | `src/views/wallet/withdraw/index.vue` | 提现拉取、离线冷签广播、哈希回推状态机监控与异常单人工撤销 |
| `/wallet/collect` | `src/views/wallet/collect/index.vue` | 碎片充值分户向冷钱包归集地址的链上资金汇总交易审计 |
| `/wallet/transaction` | `src/views/wallet/transaction/index.vue` | 充值与归集触发的分户账变流水及链上手续费核对 |
| `/wallet/transfer` | `src/views/wallet/transfer/index.vue` | 热钱包为缺 Gas 代币地址自动派发的主链手续费补给台账 |
| `/wallet/notify` | `src/views/wallet/notify/index.vue` | 充值到账钩子 Webhook 投递响应报文、错误次数审计与异常重推 |

同时集成完整的系统权限治理（用户、角色、菜单树、数据字典）与系统运行监控（在线会话、操作审计日志、定时任务、缓存监控）。

---

## 快速开发与生产部署

### 1. 安装依赖

开箱兼容 Node.js `16` / `18` / `20` / `22+`（已在 `package.json` 内置 OpenSSL 3 兼容标志）：

```bash
npm install --legacy-peer-deps
```

### 2. 启动本地开发模式

确保后端 **[wallet-central-admin](https://github.com/dhlyf666666/wallet-central-admin)** 已在 `8080` 端口就绪（API 代理配置见 `vue.config.js`）：

```bash
port=1024 npm run dev
```

### 3. 构建生产静态资源与 Nginx 部署

```bash
npm run build:prod
```

将生成的 `dist/` 目录挂载至 Nginx，并将 `/prod-api/` 反向代理至后端服务：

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

本项目基于 **[MIT License](./LICENSE)** 开源。

<div align="center">
  <b>如果这套系统对你的业务有帮助，欢迎点亮右上角 ⭐ Star 支持 <a href="https://github.com/dhlyf666666/wallet-central">Wallet Central</a> 开源生态！</b>
</div>
