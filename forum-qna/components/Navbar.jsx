'use client'

import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function Navbar() {
  const router = useRouter()

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/login')
  }

  return (
    <nav style={styles.nav}>
      <h3>Forum QnA</h3>

      <div style={styles.menu}>
        <Link href="/">Home</Link>
        <Link href="/ask">Ajukan Pertanyaan</Link>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  )
}

const styles = {
  nav: {
    padding: '16px',
    background: '#1e293b',
    color: 'white',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  menu: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
  },
}
