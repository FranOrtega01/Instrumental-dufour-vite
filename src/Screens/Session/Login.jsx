import React, { useState, useContext, useEffect } from 'react'
import './Login.scss'
import { Form, Input, Button } from 'antd'
import { MailOutlined, LockOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../Context/authContext'
import { SessionContainer } from './SessionContainer'
import { openNotificationWithIcon, TYPE } from '../../Components/notification-toast/NotificationToast'

export const Login = () => {
    const { login } = useContext(AuthContext)
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    useEffect(() => {
        document.title = 'Instrumental Dufour | Log In'
    }, [])

    const onFinish = async (values) => {
        setLoading(true)
        try {
            const success = await login(values)
            if (success) {
                navigate('/admin/dashboard')
            } else {
                openNotificationWithIcon(TYPE.ERROR, 'Invalid credentials')
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <SessionContainer>
            <h2 style={{ textAlign: 'center', fontSize: 28, fontWeight: 600, marginBottom: 24 }}>Log In</h2>
            <Form onFinish={onFinish} layout="vertical" size="large">
                <Form.Item
                    name="email"
                    rules={[
                        { required: true, message: 'Email is required' },
                        { type: 'email', message: 'Enter a valid email' },
                    ]}
                >
                    <Input prefix={<MailOutlined style={{ color: '#8597a3' }} />} placeholder="Email" />
                </Form.Item>

                <Form.Item
                    name="password"
                    rules={[{ required: true, message: 'Password is required' }]}
                >
                    <Input.Password prefix={<LockOutlined style={{ color: '#8597a3' }} />} placeholder="Password" />
                </Form.Item>

                <Form.Item style={{ marginTop: 8 }}>
                    <Button
                        type="primary"
                        htmlType="submit"
                        loading={loading}
                        block
                        style={{ backgroundColor: '#00266e', borderColor: '#00266e', height: 48, fontSize: 16 }}
                    >
                        Log In
                    </Button>
                </Form.Item>
            </Form>
        </SessionContainer>
    )
}
