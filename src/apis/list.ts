import { http } from '@/utils'

import type { ResType } from './shared'

//  2. 定义具体的接口类型

export type ChannelItem = {
  id: number
  name: string
}

type ChannelRes = {
  channels: ChannelItem[]
}

// 请求频道列表

// axios提供了request泛型方法，方便我们传入类型参数推导出api返回值的类型
// axios.request<Type>({url:'xxx',...}).then(res=>
//   console.log(res.data)
// )
// res.data 的类型 即 Type类型

// type ResType<ChannelRes> = {
// message: string
// data: ChannelRes = {channels: ChannelItem[]}
// }

// http.request<ResType<ChannelRes>>({
// url: '/channels',
//   })

// 3. 组合1和2的类型，得到最终传给request泛型的参数类型
// const res = await http.get('/channels')
// js: return http({...}) 函数调用
// ts: return http.request<Type>({...}) 返回的 Promise 完成后会得到 ResType<ChannelRes> 类型的数据

export function fetchChannelAPI() {
  return http.request<ResType<ChannelRes>>({
    url: '/channels',
    method: 'GET'
  })
}

// return的response.data的类型是 
// { message: string;
//  data: {channels: channelItem[];}
// }
// ChannelItem = { id: number; name: string;}


// 请求文章列表
type ListItem = {
  art_id: string
  title: string
  aut_id: string
  comm_count: number
  pubdate: string
  aut_name: string
  is_top: number
  cover: {
    type: number
    images: string[]
  }
}

export type ListRes = {
  results: ListItem[];
  pre_timestamp: string;
}

export type ReqParams = {
  channel_id: string;
  timestamp: string;
}

// 函数参数params 是后端的请求参数(Query参数)
// 函数的return值 是后端的返回响应
export function fetchListAPI(params: ReqParams) {
  return http.request<ResType<ListRes>>({
    url: '/articles',
    params,
  })
}

