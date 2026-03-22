import React, { useEffect, useState } from 'react'
import { Modal, Form, Input, Row, Col, Button } from 'antd'
import config from '../../../../config/config'
import { openNotificationWithIcon, TYPE } from '../../../../Components/notification-toast/NotificationToast'

export const EnterpriseModal = ({ id, onClose, updateEnterprises }) => {
    const [form] = Form.useForm()
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (id) {
            fetch(`${config.backURL}/api/admin/enterprise/${id}`, { credentials: 'include' })
                .then(r => r.json())
                .then(json => {
                    const enterprise = json.payload
                    form.setFieldsValue({
                        name: enterprise?.name,
                        email: enterprise?.email,
                        country: enterprise?.country,
                        cuit: enterprise?.cuil,
                        adress: enterprise?.adress,
                        phone: enterprise?.phone,
                    })
                })
                .catch(() => openNotificationWithIcon(TYPE.ERROR, 'Error loading enterprise'))
        }
    }, [id, form])

    const handleFinish = async (values) => {
        setLoading(true)
        try {
            const method = id ? 'PUT' : 'POST'
            const uri = `${config.backURL}/api/admin/enterprise${id ? '/' + id : ''}`
            const response = await fetch(uri, {
                method,
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify(values),
            })
            if (response.ok) {
                openNotificationWithIcon(TYPE.SUCCESS, id ? 'Enterprise updated' : 'Enterprise created')
                updateEnterprises()
                onClose()
            } else {
                openNotificationWithIcon(TYPE.ERROR, 'Error saving enterprise')
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <Modal
            open
            title={<span style={{ fontSize: 20, color: '#858796' }}>{id ? 'Update Enterprise' : 'Add Enterprise'}</span>}
            onCancel={onClose}
            footer={[
                <Button key="cancel" onClick={onClose}>Close</Button>,
                <Button
                    key="submit"
                    type="primary"
                    loading={loading}
                    onClick={() => form.submit()}
                    style={{ backgroundColor: '#6A5BE2', borderColor: '#6A5BE2' }}
                >
                    {id ? 'Update' : 'Add'}
                </Button>,
            ]}
        >
            <Form form={form} layout="vertical" onFinish={handleFinish}>
                <Row gutter={12}>
                    <Col span={12}>
                        <Form.Item name="name" label="Name" rules={[{ required: true, message: 'Name is required' }]}>
                            <Input placeholder="Name" />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item name="country" label="Country" rules={[{ required: true, message: 'Country is required' }]}>
                            <Input placeholder="Country" />
                        </Form.Item>
                    </Col>
                </Row>

                <Row gutter={12}>
                    <Col span={12}>
                        <Form.Item name="email" label="Email" rules={[{ required: true, message: 'Email is required' }, { type: 'email', message: 'Invalid email' }]}>
                            <Input placeholder="Email" />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item name="phone" label="Phone">
                            <Input placeholder="Phone" />
                        </Form.Item>
                    </Col>
                </Row>

                <Row gutter={12}>
                    <Col span={12}>
                        <Form.Item name="cuit" label="CUIT">
                            <Input placeholder="CUIT" />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item name="adress" label="Address">
                            <Input placeholder="Address" />
                        </Form.Item>
                    </Col>
                </Row>
            </Form>
        </Modal>
    )
}
