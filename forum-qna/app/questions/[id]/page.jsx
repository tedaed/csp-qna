'use client'

import { supabase } from '@/lib/supabase'
import { useEffect, useState } from 'react'

export default function Detail({ params }) {
  const { id } = params
  const [question, setQuestion] = useState(null)
  const [answers, setAnswers] = useState([])
  const [content, setContent] = useState('')

  useEffect(() => {
    async function fetchData() {
      const { data: q } = await supabase
        .from('questions')
        .select('title, content')
        .eq('id', id)
        .single()

      const { data: a } = await supabase
        .from('answers')
        .select('content')
        .eq('question_id', id)

      setQuestion(q)
      setAnswers(a || [])
    }

    fetchData()
  }, [id])

  async function submitAnswer(e) {
    e.preventDefault()
    const { data: { user } } = await supabase.auth.getUser()

    await supabase.from('answers').insert({
      content,
      question_id: id,
      user_id: user.id
    })

    setContent('')
    window.location.reload()
  }

  if (!question) return <p>Loading...</p>

  return (
    <div>
      <h1>{question.title}</h1>
      <p>{question.content}</p>

      <h3>Jawaban</h3>
      {answers.map((a, i) => (
        <p key={i}>• {a.content}</p>
      ))}

      <form onSubmit={submitAnswer}>
        <textarea
          value={content}
          onChange={e => setContent(e.target.value)}
        />
        <button>Kirim Jawaban</button>
      </form>
    </div>
  )
}
