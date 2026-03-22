import React, { useState, useEffect } from 'react'
import { Modal, Input, Button } from 'antd'
import { BsFillTrashFill } from 'react-icons/bs'
import config from '../../../../config/config'
import { openNotificationWithIcon, TYPE } from '../../../../Components/notification-toast/NotificationToast'

export const HistoryModal = ({ id, onClose }) => {
    const [history, setHistory] = useState([])
    const [message, setMessage] = useState('')

    const fetchHistory = async () => {
        try {
            const response = await fetch(`${config.backURL}/api/admin/contact/${id}/history`, { credentials: 'include' })
            const json = await response.json()
            setHistory(json.payload ?? [])
        } catch {
            openNotificationWithIcon(TYPE.ERROR, 'Error loading history')
        }
    }

    useEffect(() => {
        fetchHistory()
    }, [id])

    const handleSubmit = async () => {
        if (!message.trim()) return
        try {
            const response = await fetch(`${config.backAPI}/contact/${id}/history`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ message }),
            })
            if (response.ok) {
                setMessage('')
                fetchHistory()
            }
        } catch {
            openNotificationWithIcon(TYPE.ERROR, 'Error adding message')
        }
    }

    const handleDelete = async (logId, logDate) => {
        try {
            const response = await fetch(`${config.backAPI}/contact/${id}/history/${logId}`, {
                method: 'DELETE',
                credentials: 'include',
            })
            if (response.ok) fetchHistory()
        } catch {
            openNotificationWithIcon(TYPE.ERROR, 'Error deleting message')
        }
    }

    return (
        <Modal
            open
            title={<span style={{ fontSize: 20, color: '#858796' }}>History</span>}
            onCancel={onClose}
            footer={[<Button key="close" onClick={onClose}>Close</Button>]}
        >
            <div className="historyCont">
                <ul>
                    {history?.map((log, index) => (
                        <div key={`${index}-${id}-${log.date}`}>
                            <li>{log.message}</li>
                            <p>{log.date}</p>
                            <BsFillTrashFill
                                color="#DB0035"
                                style={{ cursor: 'pointer' }}
                                onClick={() => handleDelete(log.id, log.date)}
                            />
                        </div>
                    ))}
                </ul>
                <form onSubmit={e => { e.preventDefault(); handleSubmit() }}>
                    <Input.TextArea
                        value={message}
                        onChange={e => setMessage(e.target.value)}
                        onKeyDown={e => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault()
                                handleSubmit()
                            }
                        }}
                        rows={3}
                        placeholder="Add a note..."
                    />
                    <Button
                        type="primary"
                        onClick={handleSubmit}
                        style={{ marginTop: 10, backgroundColor: '#6A5BE2', borderColor: '#6A5BE2', alignSelf: 'flex-end' }}
                    >
                        Add
                    </Button>
                </form>
            </div>
        </Modal>
    )
}
