import React, { createContext, useState } from 'react';
import { ShipModal } from '../Screens/Admin/Components/Modals/ShipModal';
import { EnterpriseModal } from '../Screens/Admin/Components/Modals/EnterpriseModal';
import { HistoryModal } from '../Screens/Admin/Components/Modals/HistoryModal';

const ModalContext = createContext();

const ModalProvider = ({ updateEnterprises, updateContacts, enterprises, children }) => {
    const [shipModal, setShipModal] = useState({ open: false, id: null });
    const [enterpriseModal, setEnterpriseModal] = useState({ open: false, id: null });
    const [historyModal, setHistoryModal] = useState({ open: false, id: null });

    const openContactModal = (id = null) => setShipModal({ open: true, id });
    const openEnterpriseModal = (id = null) => setEnterpriseModal({ open: true, id });
    const openHistoryModal = (id) => setHistoryModal({ open: true, id });

    const closeModal = () => {
        setShipModal({ open: false, id: null });
        setEnterpriseModal({ open: false, id: null });
        setHistoryModal({ open: false, id: null });
    };

    return (
        <ModalContext.Provider value={{ openContactModal, openEnterpriseModal, openHistoryModal, closeModal }}>
            {children}
            {shipModal.open && (
                <ShipModal
                    id={shipModal.id}
                    onClose={closeModal}
                    updateContacts={updateContacts}
                    enterprises={enterprises}
                />
            )}
            {enterpriseModal.open && (
                <EnterpriseModal
                    id={enterpriseModal.id}
                    onClose={closeModal}
                    updateEnterprises={updateEnterprises}
                />
            )}
            {historyModal.open && (
                <HistoryModal
                    id={historyModal.id}
                    onClose={closeModal}
                />
            )}
        </ModalContext.Provider>
    );
};

export { ModalContext, ModalProvider };