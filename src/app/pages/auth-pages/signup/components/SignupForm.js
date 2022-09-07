import React, {useState} from 'react';
import {Form, Formik} from "formik";
import Fab from "@mui/material/Fab";
import AddIcon from "@mui/icons-material/Add";
import Div from "@jumbo/shared/Div";
import * as yup from "yup";
import JumboAppTextField from "@jumbo/components/JumboAppTextField";
import LoadingButton from "@mui/lab/LoadingButton";
import {useAuthCreateUserWithEmailAndPassword} from "@react-query-firebase/auth";
// import {auth} from "@jumbo/services/auth/firebase/firebase";

import AuthService from '../../../../services/auth-service';
import {Redirect} from "react-router-dom";

const validationSchema = yup.object({
    email: yup
        .string('Enter your email')
        .email('Enter a valid email')
        .required('Email is required'),
    password: yup
        .string('Enter your password')
        .required('Password is required'),
    name: yup
        .string("Enter your name")
        .required("Name is required"),
});

const SignupForm = () => {
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    
    const navigate = Redirect();

    const onSignup = async (e) => {

        console.log(email)
    console.log(phone)
    console.log(password)
        try {
            await AuthService.signup(email, phone, password).then(
                (response) => {
                    // check for token and user already exists with 200
                    console.log('signed up successfully',response);
                    navigate('/dashboards/misc')
                    window.location.reload();
                },
                (error) => {
                    console.log(error);
                }
            );
        }catch(err){
            console.log(err)
        }
    }


 

    return (
        <Formik
            validateOnChange={true}
            initialValues={{
                email: '',
                phone: '',
                password: '',
            }}
            validationSchema={validationSchema}
            onSubmit={(data, {setSubmitting}) => {
                setSubmitting(true);
                onSignup(data.email, data.phone, data.password);
                setSubmitting(false);
            }}
        >
            {({isSubmitting}) => (
                <Form noValidate autoComplete="off">
                    <Fab color="secondary" aria-label="add"
                         sx={{
                             display: 'flex',
                             marginLeft: 'auto',
                             transform: 'translateY(-50%)',
                         }}
                    >
                        <AddIcon/>
                    </Fab>
                    <Div sx={{mb: 3, mt: 1}}>
                        <JumboAppTextField
                            fullWidth
                            name="email"
                            label="Email"
                        />
                    </Div>
                    <Div sx={{mb: 3, mt: 1}}>
                        <JumboAppTextField
                            fullWidth
                            name="phone"
                            label="Phone"
                        />
                    </Div>
                    <Div sx={{mb: 2, mt: 1}}>
                        <JumboAppTextField
                            fullWidth
                            name="password"
                            label="Password"
                            type="password"
                        />
                    </Div>
                    <LoadingButton
                        fullWidth
                        type="submit"
                        variant="contained"
                        size="large"
                        sx={{mb: 3}}
                        // loading={isSubmitting || mutation.isLoading}
                    >Signup</LoadingButton>
                </Form>
            )}
        </Formik>
    );
};

export default SignupForm;
