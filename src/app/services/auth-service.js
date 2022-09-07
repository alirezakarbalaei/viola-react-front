import axios from "axios";

const API_URL = 'http://95.216.199.241:8000/api/auth/';

const signup = (email, phone, password) => {
    return axios
    .post(API_URL + '/register',{
        email,
        phone,
        password,
    })
    .then((response) => {
        if(response.data.accessToken){
            localStorage.setItem('user', JSON.stringify(response.data));
        }

        return response.data;
    });
};

const login = (email, password) => {
    return axios
    .post(API_URL + 'login',{
        email,
        password,
    })
    .then((response) => {
        if(response.data.accessToken) {
            console.log(response.data)
            localStorage.setItem('user',JSON.stringify(response.data));

            return response.data;
        }
    });
};

const logout = () => {
    localStorage.removeItem('user');
};

const getCurrentUser = () => {
    return JSON.parse(localStorage.getItem('user'));
};

const authService = {
    signup,
    login,
    logout,
    getCurrentUser,
};


export default authService;