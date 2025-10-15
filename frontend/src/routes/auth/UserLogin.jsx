import React from 'react'
import '../../styles/auth.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const UserLogin =  ()=>{
  const navigate = useNavigate()
  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   const email = e.target.email.value;
  //   const password = e.target.password.value;
  //   console.log(email,password);
      
    
     
  //    const response= await axios.post('http://localhost:3000/api/auth/user/login', {
  //     email,
  //     password
  //   },{withCredentials:true});
  //   console.log(response.data);
  //   navigate('/')


  // }

  const handleSubmit = async (e) => {
  e.preventDefault();
  const email = e.target.email.value;
  const password = e.target.password.value;
  console.log(email, password);

  try {
    const response = await axios.post(
      'http://localhost:3000/api/auth/user/login',
      { email, password },
      { withCredentials: true }
    );
    console.log(response.data);
    navigate('/');
  } catch (error) {
    console.error("Login error:", error.response?.data || error.message);
    alert(error.response?.data?.message || "Login failed");
  }
};

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-title">Welcome back</div>
          <div className="auth-sub">Sign in to continue to your account.</div>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label className="label">Email</label>
            <input className="input" placeholder="you@example.com" name="email"/>
          </div>

          <div className="form-row">
            <label className="label">Password</label>
            <input className="input" type="password" placeholder="••••••••" name="password"/>
          </div>

          <div className="actions single">
            <button type="submit" className="btn">Sign in</button>
          </div>

          <div className="bottom-note">Don't have an account? <a className="link" href="/user/register">Create account</a></div>
        </form>
      </div>
    </div>
  )
}

export default UserLogin
