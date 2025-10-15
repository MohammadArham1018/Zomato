import React from 'react'
import '../../styles/auth.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const PartnerLogin = ()=>{
  const navigate = useNavigate()
  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    
    const response= await axios.post('http://localhost:3000/api/auth/food-partner/login', {
      email,
      password
  },{withCredentials:true});


    console.log(response.data);
    navigate('/create-food')

  }
  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-title">Partner sign in</div>
          <div className="auth-sub">Sign in to access partner dashboard and orders.</div>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label className="label">Email</label>
            <input className="input" placeholder="partner@example.com" name='email' />
          </div>

          <div className="form-row">
            <label className="label">Password</label>
            <input className="input" type="password" placeholder="••••••••"  name='password'/>
          </div>

          <div className="actions single">
            <button type="submit" className="btn">Sign in</button>
            
          </div>

          <div className="bottom-note">Don't have a partner account? <a className="link" href="/food-partner/register">Create account</a></div>
        </form>
      </div>
    </div>
  )
}

export default PartnerLogin
