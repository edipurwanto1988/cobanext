'use client';

import Image from "next/image";
import InteractiveElements from "@/components/InteractiveElements";
import SupabaseTest from "@/components/SupabaseTest";

export default function Home() {
  return (
    <div className="min-h-screen animated-gradient">
      {/* Navigation */}
      <nav className="flex justify-between items-center p-6 max-w-6xl mx-auto bg-white/10 backdrop-blur-md rounded-2xl mt-4">
        <div className="text-2xl font-bold text-white">Portfolio</div>
        <div className="hidden md:flex space-x-6">
          <a href="#home" className="text-white hover:text-yellow-300 transition-colors font-medium" onClick={(e) => {
            e.preventDefault();
            document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
          }}>Beranda</a>
          <a href="#about" className="text-white hover:text-yellow-300 transition-colors font-medium" onClick={(e) => {
            e.preventDefault();
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
          }}>Tentang</a>
          <a href="#projects" className="text-white hover:text-yellow-300 transition-colors font-medium" onClick={(e) => {
            e.preventDefault();
            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          }}>Proyek</a>
          <a href="#contact" className="text-white hover:text-yellow-300 transition-colors font-medium" onClick={(e) => {
            e.preventDefault();
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          }}>Kontak</a>
        </div>
        <InteractiveElements />
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-16">
        {/* Hero Section */}
        <section id="home" className="flex flex-col md:flex-row items-center justify-between min-h-screen fade-in">
          <div className="md:w-1/2 mb-10 md:mb-0 fade-in">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
              Halo, Saya <span className="text-yellow-300">John Doe</span>
            </h1>
            <h2 className="text-2xl md:text-3xl text-white/90 mb-6 drop-shadow-md">
              Full Stack Developer
            </h2>
            <p className="text-lg text-white/80 mb-8 drop-shadow">
              Saya adalah seorang developer yang passionate tentang menciptakan pengalaman web yang menarik dan fungsional. Dengan keahlian dalam berbagai teknologi modern, saya siap membantu mewujudkan ide Anda menjadi kenyataan.
            </p>
            <div className="flex space-x-4">
              <button className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-lg hover:bg-yellow-300 transition-colors btn-animate font-semibold shadow-lg glow">
                Lihat Portfolio
              </button>
              <button className="border-2 border-white text-white px-6 py-3 rounded-lg hover:bg-white hover:text-purple-600 transition-colors btn-animate font-semibold shadow-lg glow">
                Hubungi Saya
              </button>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80 floating">
              <div className="absolute inset-0 bg-yellow-400 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute inset-4 bg-pink-400 rounded-full opacity-30 animate-pulse"></div>
              <div className="absolute inset-8 bg-white rounded-full opacity-90 flex items-center justify-center shadow-2xl glow">
                <div className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 text-6xl font-bold">JD</div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-16 fade-in bg-white/10 backdrop-blur-sm rounded-3xl mx-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-12 drop-shadow-lg">Tentang Saya</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold text-white mb-4 drop-shadow-md">Pendidikan & Pengalaman</h3>
              <p className="text-white/90 mb-4">
                Lulusan dari Universitas Indonesia dengan jurusan Teknik Informatika. Saya memiliki pengalaman lebih dari 5 tahun dalam pengembangan web aplikasi.
              </p>
              <p className="text-white/90">
                Selama karir saya, saya telah bekerja dengan berbagai klien dari startup hingga perusahaan besar, membantu mereka membangun solusi digital yang inovatif.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-white mb-4 drop-shadow-md">Keahlian</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-4 rounded-lg shadow-lg card-hover text-white glow">
                  <h4 className="font-semibold text-white">Frontend</h4>
                  <p className="text-white/90">React, Next.js, TypeScript</p>
                </div>
                <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-4 rounded-lg shadow-lg card-hover text-white glow">
                  <h4 className="font-semibold text-white">Backend</h4>
                  <p className="text-white/90">Node.js, Python, PostgreSQL</p>
                </div>
                <div className="bg-gradient-to-br from-green-500 to-teal-500 p-4 rounded-lg shadow-lg card-hover text-white glow">
                  <h4 className="font-semibold text-white">Design</h4>
                  <p className="text-white/90">Figma, Tailwind CSS</p>
                </div>
                <div className="bg-gradient-to-br from-orange-500 to-red-500 p-4 rounded-lg shadow-lg card-hover text-white glow">
                  <h4 className="font-semibold text-white">Tools</h4>
                  <p className="text-white/90">Git, Docker, AWS</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-16 fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-12 drop-shadow-lg">Proyek Saya</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-md rounded-lg shadow-lg overflow-hidden card-hover border border-white/20 glow">
              <div className="h-48 bg-gradient-to-br from-purple-400 via-pink-500 to-red-500"></div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">E-Commerce Platform</h3>
                <p className="text-white/80 mb-4">Platform e-commerce modern dengan fitur pembayaran terintegrasi dan sistem inventory.</p>
                <div className="flex space-x-2">
                  <span className="px-3 py-1 bg-purple-500/30 text-white rounded-full text-sm border border-white/20">React</span>
                  <span className="px-3 py-1 bg-pink-500/30 text-white rounded-full text-sm border border-white/20">Node.js</span>
                  <span className="px-3 py-1 bg-red-500/30 text-white rounded-full text-sm border border-white/20">MongoDB</span>
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-lg shadow-lg overflow-hidden card-hover border border-white/20 glow">
              <div className="h-48 bg-gradient-to-br from-blue-400 via-cyan-500 to-teal-500"></div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">Task Management App</h3>
                <p className="text-white/80 mb-4">Aplikasi manajemen tugas dengan fitur kolaborasi real-time dan dashboard analytics.</p>
                <div className="flex space-x-2">
                  <span className="px-3 py-1 bg-blue-500/30 text-white rounded-full text-sm border border-white/20">Next.js</span>
                  <span className="px-3 py-1 bg-cyan-500/30 text-white rounded-full text-sm border border-white/20">TypeScript</span>
                  <span className="px-3 py-1 bg-teal-500/30 text-white rounded-full text-sm border border-white/20">PostgreSQL</span>
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-lg shadow-lg overflow-hidden card-hover border border-white/20 glow">
              <div className="h-48 bg-gradient-to-br from-green-400 via-yellow-500 to-orange-500"></div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">Social Media Dashboard</h3>
                <p className="text-white/80 mb-4">Dashboard untuk mengelola multiple social media accounts dengan scheduling posts.</p>
                <div className="flex space-x-2">
                  <span className="px-3 py-1 bg-green-500/30 text-white rounded-full text-sm border border-white/20">Vue.js</span>
                  <span className="px-3 py-1 bg-yellow-500/30 text-white rounded-full text-sm border border-white/20">Python</span>
                  <span className="px-3 py-1 bg-orange-500/30 text-white rounded-full text-sm border border-white/20">Redis</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-12 drop-shadow-lg">Hubungi Saya</h2>
          <div className="max-w-2xl mx-auto">
            <div className="bg-white/10 backdrop-blur-md rounded-lg shadow-lg p-8 card-hover border border-white/20 glow">
              <form className="space-y-6" onSubmit={async (e) => {
                e.preventDefault();
                const name = document.getElementById('name') as HTMLInputElement;
                const email = document.getElementById('email') as HTMLInputElement;
                const message = document.getElementById('message') as HTMLTextAreaElement;
                
                if (!name.value || !email.value || !message.value) {
                  alert('Mohon lengkapi semua field');
                  return;
                }
                
                try {
                  const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                      name: name.value,
                      email: email.value,
                      message: message.value,
                    }),
                  });
                  
                  const data = await response.json();
                  
                  if (data.success) {
                    alert(data.message);
                    name.value = '';
                    email.value = '';
                    message.value = '';
                  } else {
                    alert('Error: ' + (data.error || 'Terjadi kesalahan'));
                  }
                } catch (error) {
                  alert('Terjadi kesalahan saat mengirim pesan. Silakan coba lagi.');
                }
              }}>
                <div>
                  <label htmlFor="name" className="block text-white font-medium mb-2">Nama</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 text-white placeholder-white/60"
                    placeholder="Nama Anda"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-white font-medium mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 text-white placeholder-white/60"
                    placeholder="email@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-white font-medium mb-2">Pesan</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full px-4 py-2 bg-white/20 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 text-white placeholder-white/60"
                    placeholder="Pesan Anda..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-yellow-400 text-gray-900 py-3 rounded-lg hover:bg-yellow-300 transition-colors btn-animate font-semibold shadow-lg glow shimmer"
                >
                  Kirim Pesan
                </button>
              </form>
              <div className="mt-8 flex justify-center space-x-6">
                <a href="#" className="text-white hover:text-yellow-300 transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" className="text-white hover:text-yellow-300 transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
                <a href="#" className="text-white hover:text-yellow-300 transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z"/>
                  </svg>
                </a>
                <a href="#" className="text-white hover:text-yellow-300 transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black/30 backdrop-blur-md text-white py-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p>&copy; 2024 John Doe. All rights reserved.</p>
            </div>
            <div className="flex space-x-6">
              <a href="#home" className="hover:text-yellow-300 transition-colors" onClick={(e) => {
                e.preventDefault();
                document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
              }}>Beranda</a>
              <a href="#about" className="hover:text-yellow-300 transition-colors" onClick={(e) => {
                e.preventDefault();
                document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
              }}>Tentang</a>
              <a href="#projects" className="hover:text-yellow-300 transition-colors" onClick={(e) => {
                e.preventDefault();
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}>Proyek</a>
              <a href="#contact" className="hover:text-yellow-300 transition-colors" onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}>Kontak</a>
            </div>
          </div>
        </div>
      </footer>
      
      {/* Supabase Test Component */}
      <SupabaseTest />
    </div>
  );
}
