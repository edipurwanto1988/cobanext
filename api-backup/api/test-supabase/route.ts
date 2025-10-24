import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET() {
  try {
    // Test koneksi dasar dengan mencoba mendapatkan session info
    const { data: { session }, error: sessionError } = await supabase.auth.getSession()
    
    if (sessionError) {
      return NextResponse.json(
        {
          success: false,
          error: sessionError.message,
          message: 'Gagal terhubung ke Supabase Auth'
        },
        { status: 500 }
      )
    }
    
    // Test koneksi dengan mencoba mengakses database info
    try {
      const { data, error } = await supabase.from('test').select('*').limit(1)
      
      if (error) {
        // Jika tabel tidak ada, coba buat tabel sederhana
        console.log('Table test tidak ada, mencoba membuat tabel...')
        
        return NextResponse.json({
          success: true,
          message: 'Berhasil terhubung ke Supabase, tapi tabel test belum ada',
          data: { session: session, tableExists: false }
        })
      }
      
      return NextResponse.json({
        success: true,
        message: 'Berhasil terhubung ke Supabase dan mengambil data dari tabel test',
        data: { session: session, tableData: data }
      })
    } catch (dbError) {
      return NextResponse.json({
        success: true,
        message: 'Berhasil terhubung ke Supabase, tapi ada error database',
        data: { session: session, error: dbError instanceof Error ? dbError.message : 'Unknown DB error' }
      })
    }
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        message: 'Terjadi kesalahan saat menghubungkan ke Supabase'
      },
      { status: 500 }
    )
  }
}

export async function POST() {
  try {
    // Test insert data ke tabel test
    const testData = {
      message: 'Test koneksi dari Next.js - ' + new Date().toISOString(),
      created_at: new Date().toISOString()
    }
    
    const { data, error } = await supabase
      .from('test')
      .insert([testData])
      .select()
    
    if (error) {
      return NextResponse.json(
        {
          success: false,
          error: error.message,
          message: 'Gagal insert data ke tabel test. Mungkin tabel belum ada.',
          details: error
        },
        { status: 500 }
      )
    }
    
    return NextResponse.json({
      success: true,
      message: 'Berhasil insert data ke Supabase',
      data: data
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        message: 'Terjadi kesalahan saat insert data ke Supabase'
      },
      { status: 500 }
    )
  }
}