import { aegis } from './Aegis'

/** 后端地址，可以在 .env 里用 VITE_API_BASE 覆盖 */
export const API_BASE = import.meta.env.VITE_API_BASE
//封装http，不使用axios
export const http = async <T>(method: string = 'GET', path: string, body: unknown = {}) => {
  const res = await fetch(API_BASE + path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    // GET / HEAD 带 body 浏览器会直接抛 TypeError，所以这两种只发空
    body: method === 'GET' || method === 'HEAD' ? undefined : JSON.stringify(body),
  })
  const json = await res.json()
  if (json.code !== 200) {
    // 后端失败返回的是 HTTP 200 + code!==200，Aegis 的接口监控认不出是异常，手动补一条
    aegis.error({ msg: '接口业务错误', ext1: path, ext2: String(json.code), ext3: json })
    throw new Error(json.message || '请求失败')
  }
  return json.data as T
}
