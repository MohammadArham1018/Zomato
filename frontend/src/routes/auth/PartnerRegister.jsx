import React from 'react'
import '../../styles/auth.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
const PartnerRegister = ()=>{
  const navigate = useNavigate()


  const handleSubmit = async (e) => { 
      e.preventDefault();

      const businessName = e.target.businessName.value;
      const contactName = e.target.contactName.value;
      const phone = e.target.phone.value;
      const email = e.target.email.value;
      const password = e.target.password.value;
      const address = e.target.address.value;
      axios.post('http://localhost:3000/api/auth/food-partner/register', {
       name: businessName,
        contactName,
        phone,
        email,
        password,
        address
      },{withCredentials:true})
      .then((response)=>{
        console.log(response.data);
        navigate('/create-food')
      }).catch((error)=>{
        console.error("Registration error:", error.response?.data || error.message);
        alert(error.response?.data?.message || "Registration failed");
      })
  }
  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-title">Partner account</div>
          <div className="auth-sub">Register your food partner account to manage orders and menu.</div>
          <div className="switch">Switch : <nbsp/>
          <a className="link" href="/user/register">User</a> <nbsp/> . <nbsp/>
          <a className="link" href="/food-partner/login">Food Partner</a>
          </div>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label className="label">Business name</label>
            <input className="input" name="businessName" placeholder="e.g. Tasty Bites"  />
          </div>

          <div className="form-row">
              <label className="label">Contact name</label>
              <input className="input" name="contactName" placeholder="Full name of primary contact" />
            </div>

            <div className="form-row">
              <label className="label">Phone</label>
              <input className="input" name="phone" type="tel" placeholder="+1 555 123 4567" />
            </div>

          

          <div className="form-row">
            <label className="label">Email</label>
            <input className="input" name="email" type="email" placeholder="partner@example.com" />
          </div>

          <div className="form-row">
            <label className="label">Password</label>
            <input className="input" name="password" type="password" placeholder="••••••••" />
          </div>

          <div className="form-row">
            <label className="label">Address</label>
            <textarea className="input textarea" name="address" placeholder="Shop / Restaurant address, city, ZIP" />
          </div>

          <div className="actions single">
            <button type="submit" className="btn">Create Partner Account</button>
          </div>

          

          <div className="bottom-note">Already a partner? <a className="link" href="/food-partner/login">Sign in</a></div>
        </form>
      </div>
    </div>
  )
}

export default PartnerRegister
