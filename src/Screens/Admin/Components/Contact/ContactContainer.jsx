import React from 'react'
import { Input, Select, Pagination } from 'antd'
import { ContactList } from './ContactList'
import { EnterpriseList } from '../Enterprise/EnterpriseList'
import { useLocation } from 'react-router-dom'
import { Loading } from '../../../../Components/Loading/Loading'
import { AdminHeader } from '../AdminHeader'
import { useContactFilter } from '../../../../customHooks/useContactFilter'

const SORT_OPTIONS = [
    { value: '', label: 'Sort by' },
    { value: 'desc', label: 'Newer' },
    { value: 'asc', label: 'Older' },
]

const LIMIT_OPTIONS = [
    { value: 5, label: '5 / page' },
    { value: 10, label: '10 / page' },
    { value: 20, label: '20 / page' },
]

export const ContactContainer = ({ update, contacts, ContactContainer: isContactView }) => {
    const location = useLocation()
    const { filters, setFilters, result, loading, error } = useContactFilter(location.pathname, contacts)

    return (
        <section className="body contactBody">
            <AdminHeader>
                <h2>{isContactView ? 'Contacts' : 'Enterprises'} <span>({result.totalDocs})</span></h2>
            </AdminHeader>

            <div className="searchCont">
                <div>
                    <Input
                        value={filters.query}
                        onChange={e => setFilters(f => ({ ...f, query: e.target.value, page: 1 }))}
                        placeholder="Search..."
                        allowClear
                        style={{ width: 300, borderRadius: 15 }}
                    />
                    <Select
                        value={filters.sort}
                        onChange={val => setFilters(f => ({ ...f, sort: val, page: 1 }))}
                        options={SORT_OPTIONS}
                        style={{ width: 140, marginLeft: 16 }}
                    />
                    <Select
                        value={filters.limit}
                        onChange={val => setFilters(f => ({ ...f, limit: val, page: 1 }))}
                        options={LIMIT_OPTIONS}
                        style={{ width: 140, marginLeft: 8 }}
                    />
                </div>
            </div>

            {loading ? (
                <Loading />
            ) : error ? (
                <p style={{ textAlign: 'center', padding: '2rem' }}>Something went wrong while fetching.</p>
            ) : result.contacts?.length === 0 ? (
                <p style={{ textAlign: 'center', padding: '2rem' }}>No results found.</p>
            ) : (
                <>
                    {isContactView
                        ? <ContactList contacts={result.contacts} update={update} />
                        : <EnterpriseList update={update} enterprise={result.contacts} />
                    }
                    <div style={{ display: 'flex', justifyContent: 'center', padding: '16px 0' }}>
                        <Pagination
                            current={filters.page}
                            pageSize={filters.limit}
                            total={result.totalDocs}
                            onChange={(page, pageSize) => setFilters(f => ({ ...f, page, limit: pageSize }))}
                            showSizeChanger={false}
                        />
                    </div>
                </>
            )}
        </section>
    )
}