'use client'

import { supabase } from '@/lib/supabase'
import { useState } from 'react'

export default function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function handleRegister(e) {
    e.preventDefault()
    const { error } = await supabase.auth.signUp({
      email,
      password
    })
    if (!error) window.location.href = '/login'
  }

  return (
    <form onSubmit={handleRegister}>
      <h1>Register</h1>
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
      <button>Register</button>
    </form>
  )
}
