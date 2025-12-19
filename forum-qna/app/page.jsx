'use client'

import { supabase } from '@/lib/supabase'
import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function HomePage() {
  const [questions, setQuestions] = useState([])

  useEffect(() => {
    async function fetchQuestions() {
      const { data, error } = await supabase
        .from('questions')
        .select(`
          id,
          title,
          categories (
            name
          )
        `)
        .order('id', { ascending: false })

      if (!error) {
        setQuestions(data || [])
      }
    }

    fetchQuestions()
  }, [])

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>📚 Forum QnA</h1>
        <Link href="/ask" style={styles.askButton}>
          + Ajukan Pertanyaan
        </Link>
      </header>

      {questions.length === 0 ? (
        <p style={styles.empty}>Belum ada pertanyaan.</p>
      ) : (
        <div style={styles.list}>
          {questions.map(q => (
            <div key={q.id} style={styles.card}>
              <h3 style={styles.questionTitle}>{q.title}</h3>
              <p style={styles.category}>
                Kategori:{' '}
                {q.categories && q.categories.length > 0
                  ? q.categories[0].name
                  : '-'}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

/* ================= STYLES ================= */

const styles = {
  container: {
    maxWidth: '800px',
    margin: '40px auto',
    padding: '0 16px',
    fontFamily: 'Arial, sans-serif',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
  },
  title: {
    fontSize: '28px',
    fontWeight: 'bold',
  },
  askButton: {
    backgroundColor: '#2563eb',
    color: '#fff',
    padding: '10px 14px',
    borderRadius: '6px',
    textDecoration: 'none',
    fontSize: '14px',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  card: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '16px',
    backgroundColor: '#fafafa',
  },
  questionTitle: {
    margin: 0,
    fontSize: '18px',
  },
  category: {
    marginTop: '8px',
    fontSize: '14px',
    color: '#555',
  },
  empty: {
    textAlign: 'center',
    color: '#777',
  },
}
