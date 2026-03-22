import React, { useContext } from 'react'
import { BsFillTrashFill, BsFillPencilFill } from 'react-icons/bs'
import { ModalContext } from '../../../../Context/modalContext'
import { Modal } from 'antd'
import config from '../../../../config/config'
import { openNotificationWithIcon, TYPE } from '../../../../Components/notification-toast/NotificationToast'


export const Enterprise = ({ update, enterprise }) => {

    const { openEnterpriseModal } = useContext(ModalContext);

    const { name, cuit, email, phone, country, _id } = enterprise

    const handleUpdate = e => {
        e.stopPropagation()
        const parent = e.target.parentNode
        const id = parent.getAttribute('data-id')
        openEnterpriseModal(id)
    }

    const handleDelete = e => {
        e.stopPropagation()
        const parent = e.target.parentNode
        const id = parent.getAttribute('data-id')
        Modal.confirm({
            title: 'Are you sure?',
            content: "You won't be able to revert this!",
            okText: 'Yes, delete it!',
            okButtonProps: { danger: true },
            cancelText: 'Cancel',
            onOk: async () => {
                try {
                    await fetch(`${config.backURL}/api/admin/enterprise/${id}`, {
                        method: 'DELETE',
                        credentials: 'include',
                    })
                    openNotificationWithIcon(TYPE.SUCCESS, 'Enterprise deleted')
                    update()
                } catch {
                    openNotificationWithIcon(TYPE.ERROR, 'Could not delete enterprise')
                }
            },
        })
    }

    return (
        <article className='contactViewCard col-12'>
            <p className="contactsView-name">Name: {name}</p>
            <p className="contactsView-enterprise">Cuit: {cuit}</p>
            <p className="contactsView-email">Email: <span>{email}</span></p>
            <p className="contactsView-callSign">Phone: {phone}</p>
            <p className="contactsView-flag">Flag: {country}</p>
            <div className="contactsView-btn">
                <div data-id={_id} >
                    <BsFillPencilFill data-id={_id} onClick={(e) => handleUpdate(e)} color='#3B38C6' />
                </div>
                <div data-id={_id} >
                    < BsFillTrashFill onClick={(e) => handleDelete(e)} data-id={_id} color='#DB0035' />
                </div>
            </div>
        </article>
    )
}