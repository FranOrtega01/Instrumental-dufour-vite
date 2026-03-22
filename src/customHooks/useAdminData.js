import { useState, useCallback, useEffect } from 'react'
import config from '../config/config'

export function useAdminData() {
    const [contacts, setContacts] = useState([])
    const [enterprises, setEnterprises] = useState([])

    const updateContacts = useCallback(async () => {
        try {
            const response = await fetch(`${config.backURL}/api/admin/contact/all`, { credentials: 'include' })
            const json = await response.json()
            setContacts(json.payload ?? [])
        } catch {}
    }, [])

    const updateEnterprises = useCallback(async () => {
        try {
            const response = await fetch(`${config.backURL}/api/admin/enterprise/all`, { credentials: 'include' })
            const json = await response.json()
            setEnterprises(json.enterprises ?? [])
        } catch {}
    }, [])

    useEffect(() => {
        updateContacts()
        updateEnterprises()
    }, [updateContacts, updateEnterprises])

    return { contacts, enterprises, updateContacts, updateEnterprises }
}
