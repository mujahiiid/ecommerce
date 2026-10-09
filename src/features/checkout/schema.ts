import * as yup from "yup"
export const checkoutSchema = yup.object().shape({
    fullName: yup.string().trim().required('Full name is required'),
    email: yup.string().email('Invalid email format').required('Email is required'),
    address: yup.string().trim().required('Address is required'),
    city: yup.string().trim().required('City is required'),
    postalCode: yup.string().trim().required('Postal code is required'),
    country: yup.string().trim().required('Country is required'),

}); 