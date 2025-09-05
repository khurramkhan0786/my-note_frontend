import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api/axios'
import Logo from '../components/Logo'

function extractError(err) {
  const data = err?.response?.data;
  if (data) {
    if (typeof data === 'string') return data;
    return data.message || data.error || JSON.stringify(data);
  }
  return err?.message || 'Signup failed';
}

export default function Signup(){
  const nav = useNavigate()
  const [form, setForm] = useState({ username:'', email:'', password:'', confirmPassword:'' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const onChange = e => setForm({...form, [e.target.name]: e.target.value})

  const onSubmit = async (e)=>{
    e.preventDefault()
    setError('')
    if(form.password !== form.confirmPassword){
      setError('Passwords do not match')
      return
    }
    try{
      setLoading(true)
      await api.post('/auth/signup', form)
      alert('Signup successful! Please login.')
      nav('/login')
    }
catch (err) {
  console.error("Error during login:", err);
  setError(extractError(err));   // object ko string bana ke set karna
}
    
    finally{ setLoading(false) }
  }

  return (
    <div className="container">
      <Logo />
      <h2>Create account</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={onSubmit}>
        <label>Username</label>
        <input name="username" value={form.username} onChange={onChange} required />

        <label>Email</label>
        <input type="email" name="email" value={form.email} onChange={onChange} required />

        <label>Password</label>
        <input type="password" name="password" value={form.password} onChange={onChange} required minLength={6} />

        <label>Confirm Password</label>
        <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={onChange} required />

        <button disabled={loading}>{loading? 'Creating...' : 'Sign up'}</button>
      </form>
      <p>Have an account? <Link to="/login">Login</Link></p>
    </div>
  )
}
