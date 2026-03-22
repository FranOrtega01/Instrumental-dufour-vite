import React, { useEffect, useState } from 'react'
import { Modal, Form, Input, Select, DatePicker, Row, Col, Button } from 'antd'
import dayjs from 'dayjs'
import config from '../../../../config/config'
import { openNotificationWithIcon, TYPE } from '../../../../Components/notification-toast/NotificationToast'

const STATUS_OPTIONS = [
    { value: 'newShip', label: 'Nuevo Barco' },
    { value: 'waiting', label: 'Esperando Info' },
    { value: 'compensating', label: 'En Compensación' },
    { value: 'signing', label: 'Esperando Firma' },
    { value: 'billing', label: 'En Facturación' },
    { value: 'closed', label: 'Cerrado' },
]

export const ShipModal = ({ id, onClose, updateContacts, enterprises }) => {
    const [form] = Form.useForm()
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (id) {
            fetch(`${config.backURL}/api/admin/contact/${id}`, { credentials: 'include' })
                .then(r => r.json())
                .then(json => {
                    const contact = json.payload
                    form.setFieldsValue({
                        ...contact,
                        alertDate: contact?.alerts?.[0]?.date
                            ? dayjs(contact.alerts[0].date)
                            : dayjs(),
                    })
                })
                .catch(() => openNotificationWithIcon(TYPE.ERROR, 'Error loading contact'))
        }
    }, [id, form])

    const handleFinish = async (values) => {
        setLoading(true)
        try {
            const payload = {
                ...values,
                alertDate: values.alertDate?.toDate() ?? new Date(),
            }
            const method = id ? 'PUT' : 'POST'
            const uri = `${config.backURL}/api/admin/contact${id ? '/' + id : ''}`
            const response = await fetch(uri, {
                method,
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify(payload),
            })
            if (response.ok) {
                openNotificationWithIcon(TYPE.SUCCESS, id ? 'Ship updated' : 'Ship created')
                updateContacts()
                onClose()
            } else {
                openNotificationWithIcon(TYPE.ERROR, 'Error saving ship')
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <Modal
            open
            title={<span style={{ fontSize: 20, color: '#858796' }}>{id ? 'Update Ship' : 'Add Ship'}</span>}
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
            width={600}
        >
            <Form form={form} layout="vertical" onFinish={handleFinish}>
                <Form.Item name="enterprise" label="Enterprise" rules={[{ required: true, message: 'Enterprise is required' }]}>
                    <Select
                        placeholder="Select enterprise"
                        options={enterprises?.map(e => ({ label: e.name, value: e.name }))}
                        showSearch
                    />
                </Form.Item>

                <Row gutter={12}>
                    <Col span={12}>
                        <Form.Item name="owner" label="Owner" rules={[{ required: true, message: 'Owner is required' }]}>
                            <Input placeholder="Owner" />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item name="name" label="Ship Name" rules={[{ required: true, message: 'Name is required' }]}>
                            <Input placeholder="Name" />
                        </Form.Item>
                    </Col>
                </Row>

                <Form.Item name="email" label="Email" rules={[{ required: true, message: 'Email is required' }, { type: 'email', message: 'Invalid email' }]}>
                    <Input placeholder="Email" />
                </Form.Item>

                <Row gutter={12}>
                    <Col span={12}>
                        <Form.Item name="imoNumber" label="IMO Number">
                            <Input placeholder="IMO Number" />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item name="mmsi" label="MMSI" rules={[{ required: true, message: 'MMSI is required' }, { pattern: /^\d+$/, message: 'MMSI must be a number' }]}>
                            <Input placeholder="MMSI" />
                        </Form.Item>
                    </Col>
                </Row>

                <Row gutter={12}>
                    <Col span={12}>
                        <Form.Item name="callSign" label="Call Sign" rules={[{ required: true, message: 'Call Sign is required' }]}>
                            <Input placeholder="Call Sign" />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item name="flag" label="Flag" rules={[{ required: true, message: 'Flag is required' }]}>
                            <Input placeholder="Flag" />
                        </Form.Item>
                    </Col>
                </Row>

                <Row gutter={12}>
                    <Col span={12}>
                        <Form.Item name="portReg" label="Port Reg" rules={[{ required: true, message: 'Port Reg is required' }]}>
                            <Input placeholder="Port Reg" />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item name="compass" label="Compass" rules={[{ required: true, message: 'Compass is required' }]}>
                            <Input placeholder="Compass" />
                        </Form.Item>
                    </Col>
                </Row>

                <Row gutter={12}>
                    <Col span={12}>
                        <Form.Item name="mark" label="Mark" rules={[{ required: true, message: 'Mark is required' }]}>
                            <Input placeholder="Mark" />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item name="serialNumber" label="Serial Number" rules={[{ required: true, message: 'Serial Number is required' }]}>
                            <Input placeholder="Serial Number" />
                        </Form.Item>
                    </Col>
                </Row>

                <Row gutter={12}>
                    <Col span={12}>
                        <Form.Item name="status" label="Status">
                            <Select placeholder="Select status" options={STATUS_OPTIONS} />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item name="alertDate" label="Alert Date">
                            <DatePicker
                                format="DD/MM/YYYY"
                                disabledDate={current => current && current < dayjs().startOf('day')}
                                style={{ width: '100%' }}
                            />
                        </Form.Item>
                    </Col>
                </Row>
            </Form>
        </Modal>
    )
}
