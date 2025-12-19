'use client'

import { supabase } from '@/lib/supabase'
import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function Questions() {
  const [questions, setQuestions] = useState([])

  useEffect(() => {
    supabase
      .from('questions')
      .select('id, title, categories(name)')
      .then(({ data }) => setQuestions(data))
  }, [])

  return (
    <>
      <h1>Questions</h1>
      {questions.map(q => (
        <div key={q.id}>
          <Link href={`/questions/${q.id}`}>
            {q.title} — {q.categories?.name}
          </Link>
        </div>
      ))}
    </>
  )
}
