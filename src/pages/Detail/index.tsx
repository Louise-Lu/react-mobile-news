import { DetailDataType, fetchDetailAPI } from '@/apis/detail'
import { NavBar } from 'antd-mobile'
import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'

const Detail = () => {
    // 获取当前url的路由路径
    // const location = useLocation()
    // const selectedLoaction = location.pathname

    const [searchParams] = useSearchParams()
    // useSearchParams 是 React Router 的 Hook，它：
    // 已经内置了状态管理：当 URL 中的查询参数变化时，组件会自动重新渲染
    // 响应式：searchParams 的变化会触发组件更新
    const articleId = searchParams.get('id')
    // console.log(articleId)

    const [detail, setDetail] = useState<DetailDataType | null>(null)

    useEffect(() => {
        if (!articleId) return
        try {
            const fetchDetail = async () => {
                const res = await fetchDetailAPI(articleId)
                setDetail(res.data.data)
            }
            fetchDetail()
        }
        catch (error) {
            throw new Error('fetch list error')
        }
    }, [articleId])

    const navigate = useNavigate()
    const back = () => {
        navigate(-1)
    }

    // if (!detail) {
    //     return <div>this is loading...</div>
    // }

    return (
        <>
            {detail &&
                (<div>
                    <NavBar onBack={back}>{detail?.title}</NavBar>
                    {/* 使用 dangerouslySetInnerHTML 渲染 HTML 内容 */}
                    <div
                        dangerouslySetInnerHTML={{
                            __html: detail?.content,
                        }}></div>
                </div>)}
        </>
    )
}


export default Detail