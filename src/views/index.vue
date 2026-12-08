<template>
  <div class="app-container home">
    <el-row :gutter="20">
      <el-col :sm="24" :lg="14">
        <el-card shadow="never" class="intro-card">
          <div slot="header" class="clearfix">
            <span class="section-title">Wallet Central 多链托管与清结算控制台</span>
            <el-tag size="small" type="success" style="float: right">MIT Open Source</el-tag>
          </div>
          <p class="intro-text">
            面向交易所、支付网关与 Web3 托管场景的中心化冷热钱包管理系统。采用冷热密钥物理/逻辑隔离、双向 RSA-2048 离线签名信道、Kafka 事件驱动扫链与可插拔 HMAC-SHA256 业务钩子架构，统一审计多公链地址分配、充值入账、出金提现与自动资金归集。
          </p>
          <div class="chain-badges">
            <span class="chain-label">已支持 18 条主流公链：</span>
            <el-tag v-for="item in chains" :key="item.code" :type="item.type" size="small" class="chain-tag">
              {{ item.code }} · {{ item.desc }}
            </el-tag>
          </div>
          <div class="action-bar">
            <el-button type="primary" size="small" icon="el-icon-wallet" @click="navigate('/wallet/account')">钱包账户</el-button>
            <el-button type="success" size="small" icon="el-icon-download" @click="navigate('/wallet/deposit')">充值记录</el-button>
            <el-button type="warning" size="small" icon="el-icon-upload2" @click="navigate('/wallet/withdraw')">提现记录</el-button>
            <el-button type="info" size="small" icon="el-icon-bell" @click="navigate('/wallet/notify')">钩子通知</el-button>
          </div>
        </el-card>
      </el-col>

      <el-col :sm="24" :lg="10">
        <el-card shadow="never" class="intro-card">
          <div slot="header" class="clearfix">
            <span class="section-title">系统技术架构栈</span>
          </div>
          <el-row :gutter="16">
            <el-col :span="12">
              <div class="stack-title">核心清结算引擎</div>
              <ul class="stack-list">
                <li>Java 21 &amp; Spring Boot 3.3</li>
                <li>EVM / SVM / Move / TVM / UTXO / XRPL</li>
                <li>Apache Kafka 异步扫链流水线</li>
                <li>Redisson 分布式锁与地址缓存</li>
                <li>secp256k1 &amp; Ed25519 离线冷签隔离</li>
              </ul>
            </el-col>
            <el-col :span="12">
              <div class="stack-title">管理控制台与钩子协议</div>
              <ul class="stack-list">
                <li>Spring Boot 2.5 &amp; Spring Security</li>
                <li>MyBatis-Plus / MyBatis 双栈共享库</li>
                <li>Vue 2.6 + Element UI 2.15</li>
                <li>HMAC-SHA256 Webhook / Java SPI</li>
                <li>细粒度 RBAC 与操作审计日志</li>
              </ul>
            </el-col>
          </el-row>
        </el-card>
      </el-col>
    </el-row>

    <el-divider />

    <el-row :gutter="20">
      <el-col v-for="mod in modules" :key="mod.path" :xs="24" :sm="12" :md="8" class="module-col">
        <el-card shadow="hover" class="module-card" @click.native="navigate(mod.path)">
          <div class="module-header">
            <i :class="mod.icon" class="module-icon" />
            <span class="module-name">{{ mod.title }}</span>
          </div>
          <div class="module-desc">{{ mod.desc }}</div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
export default {
  name: 'Index',
  data() {
    return {
      chains: [
        { code: 'BTC', desc: 'Bitcoin', type: 'warning' },
        { code: 'ETH', desc: 'Ethereum / ERC-20', type: '' },
        { code: 'SOL', desc: 'Solana / SPL', type: 'success' },
        { code: 'BNB', desc: 'BNB Chain / BEP-20', type: 'warning' },
        { code: 'TRX', desc: 'TRON / TRC-20', type: 'danger' },
        { code: 'SUI', desc: 'Sui Move', type: '' },
        { code: 'APT', desc: 'Aptos Move', type: 'info' },
        { code: 'TON', desc: 'TON V4R2 / Jettons', type: '' },
        { code: 'XRP', desc: 'XRP Ledger', type: 'info' },
        { code: 'LTC', desc: 'Litecoin', type: 'info' },
        { code: 'DOGE', desc: 'Dogecoin', type: 'warning' },
        { code: 'POLYGON', desc: 'Polygon PoS', type: '' },
        { code: 'ARB', desc: 'Arbitrum One', type: '' },
        { code: 'OP', desc: 'Optimism', type: 'danger' },
        { code: 'BASE', desc: 'Base L2', type: '' },
        { code: 'AVAX', desc: 'Avalanche C-Chain', type: 'danger' },
        { code: 'FIL', desc: 'Filecoin', type: 'info' },
        { code: 'ALEO', desc: 'Aleo ZK', type: '' }
      ],
      modules: [
        { title: '钱包账户', path: '/wallet/account', icon: 'el-icon-bank-card', desc: '查看各公链托管充值地址的分户资产余额与汇总状态' },
        { title: '充值地址', path: '/wallet/address', icon: 'el-icon-key', desc: '审计冷钱包分配的多公链充值地址池与加密状态' },
        { title: '币种合约', path: '/wallet/coin', icon: 'el-icon-coin', desc: '配置主链原生币与代币合约地址、精度、确认数及最小归集阈值' },
        { title: '充值记录', path: '/wallet/deposit', icon: 'el-icon-bottom-left', desc: '实时检索链上充值入账哈希、区块高度与到账金额' },
        { title: '提现记录', path: '/wallet/withdraw', icon: 'el-icon-top-right', desc: '跟踪提现拉取、冷签广播、哈希回推状态机与异常撤销' },
        { title: '归集记录', path: '/wallet/collect', icon: 'el-icon-receiving', desc: '审计碎片充值账户向冷钱包归集地址的链上资金汇总流水' },
        { title: '账户流水', path: '/wallet/transaction', icon: 'el-icon-tickets', desc: '核对每笔充值与归集触发的分户账变明细及链上手续费' },
        { title: '手续费转账', path: '/wallet/transfer', icon: 'el-icon-CPU', desc: '监控热钱包为代币归集地址自动派发的主链 Gas 补给记录' },
        { title: '回调通知', path: '/wallet/notify', icon: 'el-icon-connection', desc: '追踪充值到账钩子异步投递响应、重试次数与异常重推' }
      ]
    }
  },
  methods: {
    navigate(path) {
      this.$router.push(path)
    }
  }
}
</script>

<style scoped lang="scss">
.home {
  color: #495060;
  .section-title {
    font-size: 16px;
    font-weight: 600;
    color: #303133;
  }
  .intro-card {
    min-height: 250px;
  }
  .intro-text {
    line-height: 1.75;
    font-size: 14px;
    color: #606266;
    margin-top: 0;
  }
  .chain-badges {
    margin: 14px 0 18px;
    .chain-label {
      font-size: 13px;
      font-weight: 600;
      margin-right: 6px;
    }
    .chain-tag {
      margin-right: 8px;
      margin-bottom: 6px;
    }
  }
  .action-bar {
    margin-top: 8px;
  }
  .stack-title {
    font-weight: 600;
    font-size: 14px;
    color: #303133;
    margin-bottom: 8px;
  }
  .stack-list {
    padding-left: 18px;
    margin: 0;
    line-height: 1.9;
    font-size: 13px;
    color: #606266;
  }
  .module-col {
    margin-bottom: 16px;
  }
  .module-card {
    cursor: pointer;
    height: 118px;
    transition: transform 0.15s ease;
    &:hover {
      transform: translateY(-2px);
    }
    .module-header {
      display: flex;
      align-items: center;
      margin-bottom: 10px;
      .module-icon {
        font-size: 20px;
        color: #409eff;
        margin-right: 8px;
      }
      .module-name {
        font-size: 15px;
        font-weight: 600;
        color: #303133;
      }
    }
    .module-desc {
      font-size: 13px;
      color: #606266;
      line-height: 1.6;
    }
  }
}
</style>
