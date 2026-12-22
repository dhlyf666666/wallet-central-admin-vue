import JSEncrypt from 'jsencrypt/bin/jsencrypt.min'

// 安全加固：禁止在前端代码中硬编码任何 RSA 私钥或弱 512-bit 密钥对
// 如需启用前端字段级公钥加密，必须通过构建环境变量 VUE_APP_RSA_PUBLIC_KEY 注入 >= 2048-bit 公钥
const publicKey = process.env.VUE_APP_RSA_PUBLIC_KEY || ''

// 公钥单向加密
export function encrypt(txt) {
  if (!publicKey) {
    return ''
  }
  const encryptor = new JSEncrypt()
  encryptor.setPublicKey(publicKey)
  return encryptor.encrypt(txt)
}

// 安全限制：客户端严禁驻留私钥执行解密
export function decrypt() {
  return ''
}
