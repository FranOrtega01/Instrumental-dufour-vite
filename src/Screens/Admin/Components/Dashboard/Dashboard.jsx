import React from 'react'
import { KanbanBoard } from './FlowContainer/KanbanBoard'
import { AlertContainer } from './AlertContainer/AlertContainer'
import { AdminHeader } from '../AdminHeader'

export const Dashboard = ({ contacts, updateContacts }) => {
    return (
        <section className="body adminBody">
            <AdminHeader><h2>Dashboard</h2></AdminHeader>
            <AlertContainer updateContacts={updateContacts} contacts={contacts} />
            <KanbanBoard contacts={contacts} updateContacts={updateContacts} />
        </section>
    )
}
