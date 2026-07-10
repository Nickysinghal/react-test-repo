import React, { useCallback, useMemo, useState } from 'react'
import { getLocalStorage, setLocalStorage } from '../utils/localStorage'
import { AuthContext } from './AuthContext'

const AuthProvider = ({ children }) => {
    const [userData, setUserData] = useState(() => {
        if (!localStorage.getItem('Employees')) {
            setLocalStorage()
        }
        const { employees, admin } = getLocalStorage()
        return { employees, admin }
    })

    const updateEmployees = useCallback((updatedEmployees) => {
        setUserData((prev) => ({ ...(prev ?? {}), employees: updatedEmployees }))
    }, [])

    const contextValue = useMemo(
        () => ({ ...userData, updateEmployees }),
        [userData, updateEmployees],
    )

    return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
}

export default AuthProvider
