
import React, { use } from 'react'
import '../../styles/auth.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'


const UserRegister = ()=>{
  const navigate = useNavigate()
  const handleSubmit = async (e) => {
    e.preventDefault();

    const fullName = e.target.fullName.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    
   const response= await axios.post('http://localhost:3000/api/auth/user/register', {

      fullName,
      email,
      password
  },{withCredentials:true});

    console.log(response.data);
    navigate('/')

  }
  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-title">Create your account</div>
          <div className="auth-sub">Register as a user to discover and order food.</div>
          <div className="switch">Switch : <nbsp/>
          <a className="link" href="/user/login">User</a> <nbsp/> . <nbsp/>
          <a className="link" href="/food-partner/register">Food Partner</a>
          </div>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label className="label" >Full name</label>
            <input className="input" placeholder="e.g. Jane Doe" name='fullName'/>
          </div>

          <div className="form-row">
            <label className="label">Email</label>
            <input className="input" placeholder="you@example.com" name="email" />
          </div>

          <div className="form-row">
            <label className="label">Password</label>
            <input className="input" type="password" placeholder="••••••••" name="password" />
          </div>

          <div className="actions single">
            <button type="submit" className="btn">Sign Up</button>
          </div>

          <div className="bottom-note">Already have an account? <a className="link" href="/user/login">Sign in</a></div>
        </form>
      </div>
    </div>
  )
}

export default UserRegister
