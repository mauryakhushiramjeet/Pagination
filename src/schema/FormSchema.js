import * as Yup from "yup"
export const FormSchemaValidation=Yup.object({
    name:Yup.string().min(2).required("Name is required."),
    email:Yup.string().email("Invalide email adderess.").required("Eamil is required."),
    phone:Yup.string().matches(
      /^[0-9]{10}$/,
      'Phone number must be exactly 10 digits'
    )
    .required('Phone number is required'),
    password:Yup.string().required('Password is required')
    .min(8, 'Password must be at least 8 characters')
        .matches(/[A-Z]/, 'Password must contain capital letter')
        .matches(/[a-z]/, 'Password must contain small letter')
        .matches(/[0-9]/, 'Password must contain number')
    .matches(
      /[!@#$%^&*(),.?":{}|<>]/,
      'Password must contain special character')
    ,
    confirm_password:Yup.string().oneOf([Yup.ref("password"),null],"password must match.").required("Confirm password is required.")
})