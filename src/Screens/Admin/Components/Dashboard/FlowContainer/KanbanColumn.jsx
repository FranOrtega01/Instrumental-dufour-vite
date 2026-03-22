import React from 'react'
import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { KanbanCard } from './KanbanCard'

export const KanbanColumn = ({ column, contacts }) => {
    const { setNodeRef, isOver } = useDroppable({ id: column.id })

    const style = {
        backgroundColor: isOver ? '#ede9fd' : "white",
        transition: 'background-color 200ms ease',
    }

    return (
        <article style={style}>
            <h3>{column.label}</h3>
            <div ref={setNodeRef} className="flowContactCont">
                <SortableContext
                    items={contacts.map(c => c._id)}
                    strategy={verticalListSortingStrategy}
                >
                    {contacts.map(contact => (
                        <KanbanCard key={contact._id} contact={contact} />
                    ))}
                </SortableContext>
            </div>
        </article>
    )
}
