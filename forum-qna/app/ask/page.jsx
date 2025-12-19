'use client'

import { supabase } from '@/lib/supabase'
import { useEffect, useState } from 'react'

export default function Ask() {
  const [categories, setCategories] = useState([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [categoryId, setCategoryId] = useState('')

  useEffect(() => {
    supabase.from('categories').select('*')
      .then(({ data }) => setCategories(data))
  }, [])

  async function submit(e) {
    e.preventDefault()

    const { data: { user } } = await supabase.auth.getUser()

    await supabase.from('questions').insert({
      title,
      content,
      category_id: categoryId,
      user_id: user.id
    })

    window.location.href = '/questions'
  }

  return (
    <form onSubmit={submit}>
      <h1>Ask Question</h1>
      <input placeholder="Title" onChange={e => setTitle(e.target.value)} />
      <textarea placeholder="Content" onChange={e => setContent(e.target.value)} />
      <select onChange={e => setCategoryId(e.target.value)}>
        <option value="">Select Category</option>
        {categories.map(c => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>
      <button>Submit</button>
    </form>
  )
}
