import { useState, useEffect } from 'react'
import config from '../config/config'

export function useContactFilter(pathname, contacts) {
    const [filters, setFilters] = useState({ sort: '', query: '', limit: 5, page: 1 })
    const [result, setResult] = useState({ contacts: [], totalDocs: 0, totalPages: 1 })
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(false)

    useEffect(() => {
        setFilters({ sort: '', query: '', limit: 5, page: 1 })
    }, [pathname])

    useEffect(() => {
        const controller = new AbortController()

        const fetchData = async () => {
            setLoading(true)
            setError(false)
            try {
                const params = new URLSearchParams()
                if (filters.query) params.append('query', filters.query)
                if (filters.sort) params.append('sort', filters.sort)
                params.append('limit', filters.limit)
                params.append('page', filters.page)

                const response = await fetch(
                    `${config.backURL}/api${pathname}?${params.toString()}`,
                    { credentials: 'include', signal: controller.signal }
                )
                const json = await response.json()
                setResult({
                    contacts: json.payload ?? [],
                    totalDocs: json.totalDocs ?? 0,
                    totalPages: json.totalPages ?? 1,
                })
            } catch (err) {
                if (err.name !== 'AbortError') setError(true)
            } finally {
                setLoading(false)
            }
        }

        fetchData()
        return () => controller.abort()
    }, [pathname, filters, contacts])

    return { filters, setFilters, result, loading, error }
}
