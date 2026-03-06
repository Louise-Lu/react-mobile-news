// 1. 定义通用的泛型接口类型

// type 关键字 定义一个自定义类型 ResType
// <T> 添加泛型类型变量
export type ResType<T> = {
  message: string
  data: T
}
