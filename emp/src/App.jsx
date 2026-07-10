import React, { Suspense, lazy, useContext, useState } from 'react'
import Login from './components/Auth/Login'
import { AuthContext } from './context/AuthProvider'

const EmployeeDashboard = lazy(() =>
  import('./components/Dashboard/EmployeeDashboard'),
)
const AdminDashboard = lazy(() => import('./components/Dashboard/AdminDashboard'))

const getStoredUser = () => {
  const loggedInUser = localStorage.getItem('loggedInUser')
  if (!loggedInUser) {
    return null
  }
  try {
    return JSON.parse(loggedInUser)
  } catch {
    return null
  }
}

const App = () => {
  const storedUser = getStoredUser()
  const [user, setUser] = useState(storedUser?.role ?? null) //emp or admin
  const [LoggedInUserData, setLoggedInUserData] = useState(storedUser?.data ?? null)

  const authData = useContext(AuthContext)

  const handleLogin = (email, password) => {
    if (email == "admin@me.com" && password == '123') {
      
      const admin = authData.admin.find((a) => email == a.email && password == a.password);
      // console.log("admin data derived", admin);
      if (admin) {
        setUser("admin")
        setLoggedInUserData(admin);
        localStorage.setItem("loggedInUser", JSON.stringify({ role: "admin", data: admin }))
      }

    } else {
      const freshEmployees = JSON.parse(localStorage.getItem("Employees"));
      const employee = freshEmployees.find((e) => email == e.email && password == e.password);
      if (employee) {
        // console.log("employee")
        setUser("employee")
        setLoggedInUserData(employee);
        localStorage.setItem("loggedInUser", JSON.stringify({ role: "employee", data: employee }))
      } else {
        alert("invaild data")
      }


    }
  }


  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : null}
      <Suspense fallback={<div className="p-10 text-white bg-[#1c1c1c] min-h-screen">Loading dashboard...</div>}>
        {user == "admin" ? <AdminDashboard data={LoggedInUserData} changeUser={setUser} /> : null}
        {user == "employee" ? <EmployeeDashboard data={LoggedInUserData} changeUser={setUser} /> : null}
      </Suspense>
    </>
  )
}
export default App
