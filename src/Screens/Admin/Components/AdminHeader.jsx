import React, { useContext } from 'react'
import './AdminHeader.scss'
import { BsPersonCircle } from 'react-icons/bs'
import { AuthContext } from '../../../Context/authContext'
import { useNavigate } from 'react-router-dom'
import { openNotificationWithIcon, TYPE } from '../../../Components/notification-toast/NotificationToast'

export const AdminHeader = ({ children }) => {

    const navigate = useNavigate();


    const { currentUser, logout } = useContext(AuthContext)

    const handleLogout = async () => {
        const loginSuccessful = await logout();
        if (loginSuccessful) {
            navigate('/session/login');
        } else {
            openNotificationWithIcon(TYPE.ERROR, "Couldn't logout, please refresh")
        }
    }
    return (
        <>
            <header className='adminHeader shadow'>
                <div className='adminHeader-title'>
                    {children}
                </div>
                <div className='adminHeader-session'>
                    <p>{currentUser?.name || ''}</p>
                    <BsPersonCircle onClick={handleLogout} />
                </div>
            </header>
        </>
    )
}
