import React, { useState } from 'react'
import './Login.scss'
import { Form, Input, Button } from 'antd'
import { UserOutlined, MailOutlined, LockOutlined } from '@ant-design/icons'
import config from '../../config/config'
import { useNavigate } from 'react-router-dom'
import { SessionContainer } from './SessionContainer'
import { openNotificationWithIcon, TYPE } from '../../Components/notification-toast/NotificationToast'

export const Register = () => {
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const onFinish = async (values) => {
        setLoading(true)
        try {
            const response = await fetch(`${config.backURL}/session/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(values),
                credentials: 'include',
            })
            if (response.ok) {
                navigate('/admin/dashboard')
            } else {
                openNotificationWithIcon(TYPE.ERROR, 'Registration failed')
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <SessionContainer>
            <h2 style={{ textAlign: 'center', fontSize: 28, fontWeight: 600, marginBottom: 24 }}>Register</h2>
            <Form onFinish={onFinish} layout="vertical" size="large">
                <Form.Item name="name" rules={[{ required: true, message: 'Name is required' }]}>
                    <Input prefix={<UserOutlined style={{ color: '#8597a3' }} />} placeholder="Name" />
                </Form.Item>

                <Form.Item
                    name="email"
                    rules={[
                        { required: true, message: 'Email is required' },
                        { type: 'email', message: 'Enter a valid email' },
                    ]}
                >
                    <Input prefix={<MailOutlined style={{ color: '#8597a3' }} />} placeholder="Email" />
                </Form.Item>

                <Form.Item name="role" rules={[{ required: true, message: 'Role is required' }]}>
                    <Input prefix={<UserOutlined style={{ color: '#8597a3' }} />} placeholder="Role" />
                </Form.Item>

                <Form.Item name="password" rules={[{ required: true, message: 'Password is required' }, { min: 6, message: 'Minimum 6 characters' }]}>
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
                        Register
                    </Button>
                </Form.Item>
            </Form>
        </SessionContainer>
    )
}
