import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json()

    // Validasi input
    if (!name || !email || !message) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Semua field harus diisi' 
        }, 
        { status: 400 }
      )
    }

    // Validasi email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Format email tidak valid' 
        }, 
        { status: 400 }
      )
    }

    // Coba insert ke tabel contacts
    const { data, error } = await supabase
      .from('contacts')
      .insert([
        {
          name,
          email,
          message,
          created_at: new Date().toISOString()
        }
      ])
      .select()

    if (error) {
      // Jika tabel tidak ada, coba buat tabel terlebih dahulu
      console.log('Error inserting to contacts table:', error)
      
      // Coba buat tabel contacts secara otomatis
      const { error: createError } = await supabase.rpc('create_contacts_table')
      
      if (createError) {
        console.log('Error creating contacts table:', createError)
        
        // Jika masih gagal, simpan ke tabel test sebagai fallback
        const { data: fallbackData, error: fallbackError } = await supabase
          .from('test')
          .insert([
            {
              message: `CONTACT: ${name} (${email}) - ${message}`,
              created_at: new Date().toISOString()
            }
          ])
          .select()

        if (fallbackError) {
          return NextResponse.json(
            { 
              success: false, 
              error: 'Gagal menyimpan pesan. Silakan coba lagi nanti.' 
            }, 
            { status: 500 }
          )
        }

        return NextResponse.json({
          success: true,
          message: 'Pesan Anda telah terkirim! (disimpan sebagai test data)',
          data: fallbackData
        })
      }

      // Coba insert lagi setelah membuat tabel
      const { data: newData, error: insertError } = await supabase
        .from('contacts')
        .insert([
          {
            name,
            email,
            message,
            created_at: new Date().toISOString()
          }
        ])
        .select()

      if (insertError) {
        return NextResponse.json(
          { 
            success: false, 
            error: 'Gagal menyimpan pesan. Silakan coba lagi nanti.' 
          }, 
          { status: 500 }
        )
      }

      return NextResponse.json({
        success: true,
        message: 'Pesan Anda telah terkirim! Terima kasih.',
        data: newData
      })
    }

    return NextResponse.json({
      success: true,
      message: 'Pesan Anda telah terkirim! Terima kasih.',
      data: data
    })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Terjadi kesalahan server. Silakan coba lagi nanti.' 
      }, 
      { status: 500 }
    )
  }
}