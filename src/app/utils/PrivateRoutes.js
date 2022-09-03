import { Outlet, Navigate } from 'react-router-dom'
// import AppRoutes from 'app/AppRoutes'
const PrivateRoutes = () => {
    let auth = {'token':true}
    return (
        auth.token ? <Outlet/> : <Navigate to="/user-login" />
    )
}

export default PrivateRoutes