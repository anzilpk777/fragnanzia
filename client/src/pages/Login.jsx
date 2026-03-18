import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import facebook from '../assets/icons/face.svg'
import google from '../assets/icons/google.svg'
// import userIcon from '../../../assets/images/userIcon.png'
// import passwordIcon from '../../../assets/images/passwordIcon.png'
// import signupIcon from '../../../assets/images/signupImg.png'
import perfume from '../assets/image/perfume.png'
import axios from 'axios'


const Login = () => {

    const navigate = useNavigate()

    const API_URL = 'http://localhost:5000/api/register'

    const [formData, setFormData] = useState(
        {
            name: '',
            email: '',
            password: '',
        }
    )

    const inputValue = (e) => {
        setFormData(previous => ({ ...previous, [e.target.name]: e.target.value }))
    }


    const formSubmit = async (e) => {
        e.preventDefault()
        // console.log(formData);
        try {
            const response = await axios.post(API_URL, formData)
            console.log(response.data.message);
            alert(response.data.message)

            navigate('/signup')

        } catch (error) {
            console.log(error);
            alert(error.response.data.message)
        }

    }

    return (
        <section>
            <div className="sign_up_page">
                <div className="sign_up_page-image_section">
                    <img src={perfume} alt="" className='sign_up_page-img' />
                    <div className="sign_up_page-image_text">
                        <h1 className='sign_up_page-image_title'>Let’s Get Started!</h1>
                        <h1 className='sign_up_page-image_description'>Create your account and unlock the <br /> full potential of Fragranzia.</h1>
                    </div>

                </div>
                <div className="sign_up_page-create_account_section">
                    <div className="sign_up_page-create_account">
                        <button className="sign_up_page-create_account_google_btn"><img src={google} alt="" /> Google</button>
                        <button className="sign_up_page-create_account_facebook_btn"><img src={facebook} alt="" /> Facebook</button>
                    </div>

                    <h6 className='sign_up_page-create_account_with_email_text'>Or sign up with email</h6>

                    <div className="sign_up_page-create_account_details">
                        <form onSubmit={formSubmit}>
                            <div className="sign_up_page-user_details">
                                <div className="sign_up_page-user_input_groups">
                                    <div className="sign_up_page-user_name_field">
                                        {/* <img src={userIcon} alt="" /> */}
                                        <input type="text" placeholder='Enter your username' name='name' onChange={inputValue} />
                                    </div>

                                    <div className="sign_up_page-user_email_field">
                                        {/* <img src={emailIcon} alt="" /> */}
                                        <input type="text" placeholder='Enter your E - Mail' name='email' onChange={inputValue} />
                                    </div>
                                    <div className="sign_up_page-user_password_field">
                                        {/* <img src={passwordIcon} alt="" /> */}
                                        <input type="text" placeholder='Enter your password' name='password' onChange={inputValue} />
                                    </div>
                                    {/* <div className="sign_up_page-user_confirm_password_field">
                                        <img src={passwordIcon} alt="" />
                                        <input type="text" placeholder='Confirm your password' name='confirmPassword' onChange={inputValue} />
                                    </div> */}
                                </div>
                                <div className="sign_up_page-condition_box">
                                    <input type="checkbox" name="" id="" />
                                    <h6 className="sign_up_page-condition_box_text">Agree with <span>Terms & Conditions</span></h6>
                                </div>
                            </div>
                            <button type='submit' className="sign_up_page-btn">Sign up</button>
                            <h6 className='sign_up_page-alredy_account_text'>Already have an account? <Link to='/login'>Log In</Link></h6>
                        </form>
                    </div>
                </div>
            </div>
        </section>

    )
}

export default Login