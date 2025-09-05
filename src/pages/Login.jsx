import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api/axios'
import Logo from '../components/Logo'
function extractError(err) {
  const data = err?.response?.data;
  if (!data) return err?.message || "Something went wrong";

  if (typeof data === "string") return data;
  return data.message || data.error || JSON.stringify(data);
}

export default function Login(){
  const nav = useNavigate()
  const [form, setForm] = useState({ email:'', password:'' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const onChange = e => setForm({...form, [e.target.name]: e.target.value})

  const onSubmit = async (e)=>{
    e.preventDefault()
    setError('')
    try{
      setLoading(true)
      const res = await api.post('/auth/login', form)
      const token = res.data?.token
      if(token){
        localStorage.setItem('token', token)
        alert('Login successful')
        nav('/notes')
      } else {
        setError('Token missing in response')
      }
    }catch (err) {
      console.error("Login error:", err);
      setError(extractError(err));
    }finally{ setLoading(false) }
  }

  return (
    <div className="container">
      <Logo />
      <h2>Login</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={onSubmit}>
        <label>Email</label>
        <input type="email" name="email" value={form.email} onChange={onChange} required />

        <label>Password</label>
        <input type="password" name="password" value={form.password} onChange={onChange} required />

        <button disabled={loading}>{loading? 'Logging in...' : 'Login'}</button>
      </form>
      <p>No account? <Link to="/signup">Create one</Link></p>
    </div>
  )
}
