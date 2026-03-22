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
                    <Form.Item name="sailing" label="Sailing at" rules={[{ required: true, message: 'Required' }]}>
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