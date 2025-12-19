'use client'

import { supabase } from '@/lib/supabase'
import { useEffect, useState } from 'react'

export default function Detail({ params }) {
  const [question, setQuestion] = useState(null)
  const [answers, setAnswers] = useState([])
  const [content, setContent] = useState('')

  useEffect(() => {
    supabase
      .from('questions')
      .select('*, categories(name)')
      .eq('id', params.id)
      .single()
      .then(({ data }) => setQuestion(data))

    supabase
      .from('answers')
      .select('*')
      .eq('question_id', params.id)
      .then(({ data }) => setAnswers(data))
  }, [])

  async function submitAnswer(e) {
    e.preventDefault()
    const { data: { user } } = await supabase.auth.getUser()

    await supabase.from('answers').insert({
      content,
      question_id: params.id,
      user_id: user.id
    })

    location.reload()
  }

  if (!question) return null

  return (
    <>
      <h1>{question.title}</h1>
      <p>{question.content}</p>
      <small>{question.categories?.name}</small>

      <h3>Answers</h3>
      {answers.map(a => (
        <p key={a.id}>{a.content}</p>
      ))}

      <form onSubmit={submitAnswer}>
        <textarea onChange={e => setContent(e.target.value)} />
        <button>Answer</button>
      </form>
    </>
  )
}
