import React, { useContext } from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { BsFillClipboardFill, BsFillPencilFill } from 'react-icons/bs'
import { ModalContext } from '../../../../../Context/modalContext'
import { AuthContext } from '../../../../../Context/authContext'

export const KanbanCard = ({ contact }) => {
    const { openContactModal, openHistoryModal } = useContext(ModalContext)
    const { currentUser } = useContext(AuthContext)
    const { name, enterprise, mmsi, mark, _id, createdBy } = contact

    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: _id })

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
        cursor: isDragging ? 'grabbing' : 'grab',
    }

    const handleUpdate = e => {
        e.stopPropagation()
        openContactModal(_id)
    }

    const handleHistory = e => {
        e.stopPropagation()
        openHistoryModal(_id)
    }

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            className="flowContactCard shadow"
        >
            <p className="flowContact-created">{createdBy || 'Jean Marc'}</p>
            <p className="flowContact-name">{name}</p>
            <p className="flowContact-enterprise">{enterprise}</p>
            <p className="flowContact-mark">{mark}</p>
            <p className="flowContact-mmsi">{mmsi}</p>
            {currentUser?.role === 'admin' && (
                <div
                    className="flowContact-btn"
                    onPointerDown={e => e.stopPropagation()}
                >
                    <div>
                        <BsFillPencilFill onClick={handleUpdate} color="#3B38C6" />
                    </div>
                    <div>
                        <BsFillClipboardFill onClick={handleHistory} color="#ff7b00" />
                    </div>
                </div>
            )}
        </div>
    )
}
