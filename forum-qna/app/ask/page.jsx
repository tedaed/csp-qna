'use client'

import { supabase } from '@/lib/supabase'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AskPage() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [categories, setCategories] = useState([])

  useEffect(() => {
    supabase.from('categories').select('*')
      .then(({ data }) => setCategories(data || []))
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      alert('Silakan login terlebih dahulu')
      router.push('/login')
      return
    }

    await supabase.from('questions').insert({
      title,
      content,
      category_id: categoryId,
      user_id: user.id,
    })

    router.push('/')
  }

  return (
    <div style={styles.container}>
      <h1>Ajukan Pertanyaan</h1>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          placeholder="Judul pertanyaan"
          value={title}
          onChange={e => setTitle(e.target.value)}
          style={styles.input}
          required
        />

        <textarea
          placeholder="Isi pertanyaan"
          value={content}
          onChange={e => setContent(e.target.value)}
          style={styles.textarea}
          required
        />

        <select
          value={categoryId}
          onChange={e => setCategoryId(e.target.value)}
          style={styles.input}
          required
        >
          <option value="">Pilih Kategori</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        <button type="submit" style={styles.button}>
          Kirim Pertanyaan
        </button>
      </form>
    </div>
  )
}

const styles = {
  container: {
    maxWidth: 600,
    margin: '40px auto',
    fontFamily: 'Arial',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 15,
  },
  input: {
    padding: 10,
    fontSize: 14,
  },
  textarea: {
    padding: 10,
    minHeight: 120,
    fontSize: 14,
  },
  button: {
    padding: 10,
    cursor: 'pointer',
  },
}
