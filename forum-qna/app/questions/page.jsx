'use client'

import { supabase } from '@/lib/supabase'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Ask() {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [categories, setCategories] = useState([])
  const router = useRouter()

  useEffect(() => {
    supabase.from('categories').select('*')
      .then(({ data }) => setCategories(data))
  }, [])

  async function submitQuestion(e) {
    e.preventDefault()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) return alert('Login dulu')

    await supabase.from('questions').insert({
      title,
      content,
      category_id: categoryId,
      user_id: user.id,
    })

    router.push('/')
  }

  return (
    <form onSubmit={submitQuestion}>
      <h1>Ajukan Pertanyaan</h1>

      <input placeholder="Judul" onChange={e => setTitle(e.target.value)} />
      <textarea placeholder="Isi pertanyaan" onChange={e => setContent(e.target.value)} />

      <select onChange={e => setCategoryId(e.target.value)}>
        <option>Pilih Kategori</option>
        
        {categories?.map(cat => (
          <option key={cat.id} value={cat.id}>{cat.name}</option>
        ))}
      </select>

      <button>Kirim</button>
    </form>
  )
}
