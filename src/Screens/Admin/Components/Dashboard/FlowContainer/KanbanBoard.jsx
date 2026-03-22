import React, { useState, useEffect, useRef } from 'react'
import {
    DndContext,
    PointerSensor,
    useSensor,
    useSensors,
    closestCenter,
    DragOverlay,
} from '@dnd-kit/core'
import { KanbanColumn } from './KanbanColumn'
import { KanbanCard } from './KanbanCard'
import { COLUMNS } from './kanbanConfig'
import config from '../../../../../config/config'
import { openNotificationWithIcon, TYPE } from '../../../../../Components/notification-toast/NotificationToast'

export const KanbanBoard = ({ contacts, updateContacts }) => {
    const [localContacts, setLocalContacts] = useState(contacts)
    const [activeContact, setActiveContact] = useState(null)
    const boardRef = useRef(null)

    useEffect(() => {
        setLocalContacts(contacts)
    }, [contacts])

    // Horizontal scroll with mouse wheel
    useEffect(() => {
        const el = boardRef.current
        if (!el) return
        const onWheel = (e) => {
            if (e.deltaY === 0) return
            e.preventDefault()
            el.scrollLeft += e.deltaY
        }
        el.addEventListener('wheel', onWheel, { passive: false })
        return () => el.removeEventListener('wheel', onWheel)
    }, [])

    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
    )

    const handleDragStart = ({ active }) => {
        setActiveContact(localContacts.find(c => c._id === active.id) ?? null)
    }

    const handleDragEnd = async ({ active, over }) => {
        setActiveContact(null)
        if (!over) return

        const draggedContact = localContacts.find(c => c._id === active.id)
        if (!draggedContact) return

        // over.id may be a column id or a card id — resolve to column id
        const targetColumnId = COLUMNS.find(col => col.id === over.id)
            ? over.id
            : localContacts.find(c => c._id === over.id)?.status

        if (!targetColumnId || draggedContact.status === targetColumnId) return

        const updatedContact = { ...draggedContact, status: targetColumnId }

        // Optimistic update
        setLocalContacts(prev =>
            prev.map(c => c._id === active.id ? updatedContact : c)
        )

        try {
            const response = await fetch(`${config.backURL}/api/admin/contact/${active.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify(updatedContact),
            })
            if (!response.ok) throw new Error()
            updateContacts()
        } catch {
            // Rollback
            setLocalContacts(contacts)
            openNotificationWithIcon(TYPE.ERROR, 'Failed to update status')
        }
    }

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
        >
            <section className="flowCont" ref={boardRef}>
                {COLUMNS.map(col => (
                    <KanbanColumn
                        key={col.id}
                        column={col}
                        contacts={localContacts.filter(c => c.status === col.id)}
                    />
                ))}
            </section>
            <DragOverlay>
                {activeContact ? <KanbanCard contact={activeContact} /> : null}
            </DragOverlay>
        </DndContext>
    )
}
