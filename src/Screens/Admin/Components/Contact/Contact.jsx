import React, { useContext } from 'react'
import { BsFillTrashFill, BsFillPencilFill } from 'react-icons/bs'
import { ModalContext } from '../../../../Context/modalContext'
import { AuthContext } from '../../../../Context/authContext'
import { Modal } from 'antd'
import config from '../../../../config/config'
import { openNotificationWithIcon, TYPE } from '../../../../Components/notification-toast/NotificationToast'


export const Contact = ({ update, contact }) => {

    const { openContactModal } = useContext(ModalContext);
    const { currentUser } = useContext(AuthContext)

    const handleUpdate = e => {
        e.stopPropagation()
        const parent = e.target.parentNode
        const id = parent.getAttribute('data-id')
        openContactModal(id)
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
                    await fetch(`${config.backURL}/api/admin/contact/${id}`, {
                        method: 'DELETE',
                        credentials: 'include',
                    })
                    openNotificationWithIcon(TYPE.SUCCESS, 'Contact deleted')
                    update()
                } catch {
                    openNotificationWithIcon(TYPE.ERROR, 'Could not delete contact')
                }
            },
        })
    }

    const { name, enterprise, email, callSign, flag, _id } = contact
    return (
        <article className='contactViewCard col-12'>
            <p className="contactsView-name">Name: {name}</p>
            <p className="contactsView-enterprise">Enterprise: {enterprise}</p>
            <p className="contactsView-email">Email: <span>{email}</span></p>
            <p className="contactsView-callSign">Call Sign: {callSign}</p>
            <p className="contactsView-flag">Flag: {flag}</p>
            {currentUser.role === 'admin' && (
            <>
                <div className="contactsView-btn">
                    <div data-id={_id} >
                        <BsFillPencilFill data-id={_id} onClick={(e) => handleUpdate(e)} color='#3B38C6' />
                    </div>
                    <div data-id={_id} >
                        < BsFillTrashFill onClick={(e) => handleDelete(e)} data-id={_id} color='#DB0035' />
                    </div>
                </div>
            </>)}
        </article>
    )
}