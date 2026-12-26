'use client'
import React, { useState } from 'react'
import books from '../../lib/rak-buku.json'

export default function RakBuku() {
  const [q, setQ] = useState('')
  const list = (books as any[]).filter((b) => !q || (b.judul + ' ' + b.penulis).toLowerCase().includes(q.toLowerCase()))
  return (
    <main style={{ background: '#faf5ea', color: '#2b1a0c', minHeight: '100vh', fontFamily: 'Georgia, serif', padding: '32px 20px 64px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <a href="/" style={{ color: '#9a6206' }}>← Wildan Fauzy Notes</a>
        <h1 style={{ color: '#382110', fontSize: 40, margin: '16px 0 8px' }}>Rak Buku Digital</h1>
        <p style={{ maxWidth: 640, lineHeight: 1.6 }}>Dua ratus judul iBuku Klasik, sastra dunia yang diterjemahkan ulang ke bahasa Indonesia. Klik sampulnya untuk membaca atau mengunduh di iBuku.</p>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari judul atau penulis…" style={{ width: '100%', maxWidth: 420, padding: '10px 14px', border: '1px solid #e3d3b8', borderRadius: 10, background: '#fffdf8', fontSize: 16, margin: '12px 0 24px' }} />
        <p style={{ color: '#9a6206' }}>{list.length} judul</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(150px,1fr))', gap: 20 }}>
          {list.map((b) => (
            <a key={b.landing} href={b.landing} style={{ textDecoration: 'none', color: 'inherit', background: '#fffdf8', border: '1px solid #e3d3b8', borderRadius: 12, overflow: 'hidden' }}>
              <img src={b.cover} alt={b.judul} loading="lazy" style={{ width: '100%', aspectRatio: '2/3', objectFit: 'cover', display: 'block' }} />
              <div style={{ padding: '10px 12px' }}>
                <div style={{ fontWeight: 700, lineHeight: 1.3 }}>{b.judul}</div>
                <div style={{ color: '#9a6206', fontSize: 14, marginTop: 4 }}>{b.penulis}</div>
                {b.halaman ? <div style={{ fontSize: 13, marginTop: 2 }}>{b.halaman} halaman</div> : null}
              </div>
            </a>
          ))}
        </div>
      </div>
    </main>
  )
}
