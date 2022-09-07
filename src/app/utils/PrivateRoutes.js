import { useContext } from 'react'
import { userContext } from 'app/viola-context/context'
import { Outlet, Navigate } from 'react-router-dom'
// import AppRoutes from 'app/AppRoutes'
const PrivateRoutes = () => {
    let auth = useContext(userContext)
    return (
        auth.token ? <Outlet/> : <Navigate to="/user-login" />
    )
}

export default PrivateRoutes