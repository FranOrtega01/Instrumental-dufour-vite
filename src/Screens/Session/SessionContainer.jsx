import React from 'react'

export const SessionContainer = ({ children }) => {
    return (
        <section className='loginSection'>
            <div className='loginCont'>
                {children}
            </div>
        </section>
    )
}
