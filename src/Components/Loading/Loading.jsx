import React from 'react'
import { Spin } from 'antd'

export const Loading = ({ fullPage = false, ...props }) => {
    const baseStyle = fullPage
        ? { width: '100vw', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#f0f2f5' }
        : { width: '100%', display: 'flex', justifyContent: 'center', padding: '2rem 0' }

    return (
        <div style={{ ...baseStyle, ...props?.style }}>
            <Spin size="large" />
        </div>
    )
}