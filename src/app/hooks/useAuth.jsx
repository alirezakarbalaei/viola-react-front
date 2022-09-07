import { useContext } from 'react';
import AuthContext from '../viola-context/context'

const useAuth = () => {
    return useContext(AuthContext);
}

export default useAuth;