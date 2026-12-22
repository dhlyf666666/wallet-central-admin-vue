<div align="center">

**🌐 English** &nbsp;|&nbsp; **[🇨🇳 简体中文](./README.zh-CN.md)**

<br/>

<img src="./docs/assets/hero-banner.svg" alt="Wallet Central Console Banner" width="100%" />

<br/>

[![Vue.js](https://img.shields.io/badge/Vue.js-2.6.12-4FC08D?style=for-the-badge&logo=vuedotjs&logoColor=white)](https://v2.vuejs.org/)
[![Element UI](https://img.shields.io/badge/Element%20UI-2.15.14-409EFF?style=for-the-badge)](https://element.eleme.io/)
[![Mainnets](https://img.shields.io/badge/Mainnets-18%20Chains-0EA5E9?style=for-the-badge)](#console-ui-gallery)
[![Node.js](https://img.shields.io/badge/Node.js-16%20~%2022%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0%20(NO%20CLAUDE)-EF4444?style=for-the-badge)](./LICENSE)

<p align="center">
  <b>Visual multi-chain asset auditing, token governance, and deposit/withdrawal clearing operations console for <a href="https://github.com/dhlyf666666/wallet-central">Wallet Central</a>.</b>
</p>

<p align="center">
  <a href="https://github.com/dhlyf666666/wallet-central">Core Clearing Engine (wallet-central)</a> ·
  <a href="https://github.com/dhlyf666666/wallet-central-admin">Control Plane Backend (wallet-central-admin)</a> ·
  <a href="#console-ui-gallery">UI Screenshots</a> ·
  <a href="#development--deployment">Quick Start</a> ·
  <a href="./README.zh-CN.md">中文文档</a>
</p>

</div>

---

## Console Highlights

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🧭 Unified 18-Mainnet Operations</h3>
      <p>Manage native coins, token contracts, and custody address pools across <code>BTC</code>, <code>ETH</code>, <code>SOL</code>, <code>BNB</code>, <code>TRX</code>, <code>SUI</code>, <code>APT</code>, <code>TON</code>, <code>XRP</code>, <code>LTC</code>, <code>DOGE</code>, <code>POLYGON</code>, <code>ARB</code>, <code>OP</code>, <code>BASE</code>, <code>AVAX</code>, <code>FIL</code>, and <code>ALEO</code> from a single color-coded interface.</p>
    </td>
    <td width="50%" valign="top">
      <h3>🔍 End-to-End Financial Lifecycle Visibility</h3>
      <p>Trace every deposit, sub-account ledger mutation, hot-wallet gas sponsorship, automated treasury sweep, cold-signed withdrawal broadcast, and <code>HMAC-SHA256</code> webhook callback in real time.</p>
    </td>
  </tr>
</table>

---

## Console UI Gallery

<table>
  <tr>
    <td width="50%" valign="top">
      <p align="center"><b>1. 18-Chain Custody Overview &amp; Quick Navigation</b></p>
      <img src="./docs/assets/console-overview.svg" alt="Console Overview" width="100%" />
    </td>
    <td width="50%" valign="top">
      <p align="center"><b>2. Dynamic Multi-Chain Coins &amp; Token Contracts</b></p>
      <img src="./docs/assets/console-coins.svg" alt="Coins & Contracts" width="100%" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <p align="center"><b>3. On-Chain Deposit Clearing &amp; Withdrawal State Machine</b></p>
      <img src="./docs/assets/console-deposits-withdrawals.svg" alt="Deposits & Withdrawals" width="100%" />
    </td>
    <td width="50%" valign="top">
      <p align="center"><b>4. Auto-Sweeping, Gas Top-Up &amp; Webhook Replay</b></p>
      <img src="./docs/assets/console-sweeping-webhooks.svg" alt="Sweeping & Webhooks" width="100%" />
    </td>
  </tr>
</table>

---

## Views & Routes

| Route | Component | Description |
| --- | --- | --- |
| `/index` | `src/views/index.vue` | System architecture overview, 18-chain matrix & quick module navigation |
| `/wallet/account` | `src/views/wallet/account/index.vue` | Sub-account custody balance search, filtering & financial Excel export |
| `/wallet/address` | `src/views/wallet/address/index.vue` | Cold-generated 18-chain deposit address pool inspection |
| `/wallet/coin` | `src/views/wallet/coin/index.vue` | Native coins (`main`) & token contracts (`token`) decimals, confirmations & min sweep thresholds |
| `/wallet/deposit` | `src/views/wallet/deposit/index.vue` | On-chain deposit tx hashes, block heights, amounts & sweep flags |
| `/wallet/withdraw` | `src/views/wallet/withdraw/index.vue` | Withdrawal pull, cold-sign broadcast, hash callback FSM & manual cancellation |
| `/wallet/collect` | `src/views/wallet/collect/index.vue` | Automated deposit-to-cold-treasury sweeping audit trail |
| `/wallet/transaction` | `src/views/wallet/transaction/index.vue` | Double-entry sub-account balance ledger & network fee reconciliation |
| `/wallet/transfer` | `src/views/wallet/transfer/index.vue` | Hot-wallet gas sponsorship ledger for token deposit addresses |
| `/wallet/notify` | `src/views/wallet/notify/index.vue` | `HMAC-SHA256` deposit arrival webhook responses, retry counts & replay |

---

## Development & Deployment

### 1. Install Dependencies (Node.js 16 ~ 22+ Ready)

```bash
npm install --legacy-peer-deps
```

### 2. Run Dev Server

Ensure **[wallet-central-admin](https://github.com/dhlyf666666/wallet-central-admin)** is running on port `8080`:

```bash
port=1024 npm run dev
```

### 3. Production Build & Nginx Reverse Proxy

```bash
npm run build:prod
```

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

> For production deployment topology and upstream API contracts across the entire stack, refer to **[🚀 Deployment & Operations Guide (DEPLOYMENT.md)](https://github.com/dhlyf666666/wallet-central/blob/main/docs/DEPLOYMENT.md)** and **[📘 API Reference & Integration Manual (API.md)](https://github.com/dhlyf666666/wallet-central/blob/main/docs/API.md)**.

---

## Sponsor & Support

If Wallet Central helps your team or product, consider supporting ongoing open-source development:

- **Network:** `TRON (TRC-20 / TRX)` *(TRON network assets only, e.g., USDT-TRC20 / TRX)*
- **Address:**

```text
TAyjKbXhFkoiX3LfXjXXyiYJvs6tsq9uzu
```

<div align="center">
  <img src="./docs/assets/sponsor-tron.png" alt="TRON Sponsor QR Code" width="260" />
</div>

---

## License

Wallet Central contributions are released under the **[MIT + NO CLAUDE License (MITNC-1.0)](./LICENSE)** (`SPDX-License-Identifier: LicenseRef-MITNC-1.0`), explicitly excluding Anthropic, PBC and Claude / Claude Code / Anthropic training pipelines (upstream RuoYi-Vue MIT notice preserved in [`LICENSE`](./LICENSE)).
