import React from "react";
import { Form, Input, Select, Row, Col } from "antd";
import { Record } from '../Record/Record'

const COMPASSES = ['SAURA KEIKI', 'TOKIMEK INC', 'TOKYO KEIKI', 'OSAKA NUNOTANI SEIKI', 'SPERRY MARINE', 'SARACOM', 'CASSENS & PLATH', 'PLATH 2060', 'JOHN LILLEY & GUILLIE', 'OTHER']

export const CustomForm = ({ form, recordRef }) => {
    return (
        <article className="card-form row">
            <Row gutter={16} style={{ width: '100%' }}>
                <Col span={12}>
                    <Form.Item name="shipName" label="Ship's name" rules={[{ required: true, message: "Ship's name is required" }]}>
                        <Input className="input-field" />
                    </Form.Item>
                </Col>
                <Col span={12}>
                    <Form.Item name="compass" label="Magnetic Compass" rules={[{ required: true, message: 'Compass is required' }]}>
                        <Select placeholder="Magnetic Compass" options={[{ value: 'Standard', label: 'Standard' }, { value: 'Spare', label: 'Spare' }]} />
                    </Form.Item>
                </Col>
            </Row>

            <Row gutter={16} style={{ width: '100%' }}>
                <Col span={12}>
                    <Form.Item name="sailing" label="Sailing at" rules={[{ required: true, message: 'Required' }]}>
                        <Input className="input-field" />
                    </Form.Item>
                </Col>
                <Col span={12}>
                    <Form.Item name="currentVariation" label="Current Variation">
                        <Input className="input-field" />
                    </Form.Item>
                </Col>
            </Row>

            <Row gutter={16} style={{ width: '100%' }}>
                <Col span={12}>
                    <Form.Item name="long" label="Longitude" rules={[{ required: true, message: 'Required' }]}>
                        <Input className="input-field" />
                    </Form.Item>
                </Col>
                <Col span={12}>
                    <Form.Item name="lat" label="Latitude" rules={[{ required: true, message: 'Required' }]}>
                        <Input className="input-field" />
                    </Form.Item>
                </Col>
            </Row>

            <Row gutter={16} style={{ width: '100%' }}>
                <Col span={12}>
                    <Form.Item name="model" label="Model" rules={[{ required: true, message: 'Required' }]}>
                        <Input className="input-field" />
                    </Form.Item>
                </Col>
                <Col span={12}>
                    <Form.Item name="serial" label="Serial Number" rules={[{ required: true, message: 'Required' }]}>
                        <Input className="input-field" />
                    </Form.Item>
                </Col>
            </Row>

            <Record recordRef={recordRef} />

            <Form.Item name="mark" label="Trade Mark" rules={[{ required: true, message: 'Trade Mark is required' }]} style={{ width: '100%' }}>
                <Select
                    placeholder="Trade Mark"
                    options={COMPASSES.map(c => ({ value: c, label: c }))}
                />
            </Form.Item>
        </article>
    )
}