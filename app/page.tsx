"use client";

import { useState } from "react";
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>

<nav className="navbar">
  <div className="logo">
    <img src="/images/logoE.png" alt="Shopora Logo" />
    <span>Shopora</span>
  </div>

  {/* Tombol Hamburger untuk HP */}
  <button
    className="menu-toggle"
    onClick={() => setMenuOpen(!menuOpen)}
    aria-label="Toggle navigation"
    aria-expanded={menuOpen}
  >
    {menuOpen ? "✕" : "☰"}
  </button>

  {/* Menu Navigasi */}
  <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
    <li>
      <a href="#empathize" onClick={() => setMenuOpen(false)}>
        Empathize
      </a>
    </li>
    <li>
      <a href="#define" onClick={() => setMenuOpen(false)}>
        Define
      </a>
    </li>
    <li>
      <a href="#ideate" onClick={() => setMenuOpen(false)}>
        Ideate
      </a>
    </li>
    <li>
      <a href="#prototype" onClick={() => setMenuOpen(false)}>
        Prototype
      </a>
    </li>
    <li>
      <a href="#testing" onClick={() => setMenuOpen(false)}>
        Testing
      </a>
    </li>
  </ul>
</nav>

    
  {/* HERO SECTION */}
   <section className="hero">

  <div className="hero-content">

    <img
      src="/images/logoE.png"
      alt="Shopora"
      className="hero-logo"
    />

    <p>
      Solusi E-Commerce modern yang mengelola reputasi toko mereka tanpa terhambat oleh keterbatasan kemampuan teknis digital
    </p>

    <div className="hero-buttons">

      <a href="#prototype" className="primary-btn">
        Coba Prototype
      </a>

      <a
      href="https://www.figma.com/design/voNLwR6zSkMtmG79jC7eyw/Untitled?node-id=0-1"
      className="secondary-btn"
      target="_blank"
      rel="noopener noreferrer"
    >
      Tentang Project
    </a>

    </div>

  </div>

</section>
<section id="overview" className="overview-section">
  <div className="overview-container">
    
    {/* Kolom Kiri: Penjelasan Utama */}
    <div className="overview-left">
      <h2>Kenapa <span>Shopora?</span></h2>
      <p>
        Proyek ini berfokus pada identifikasi dan penyelesaian <strong>pain points</strong> kritis 
        yang dihadapi oleh para pelaku UMKM dan pengguna e-commerce di Indonesia, terutama dalam 
        menghadapi hambatan operasional dan keterbatasan literasi digital.
      </p>
      <p>
        Tujuannya adalah merancang pengalaman berbelanja dan mengelola toko yang lebih andal, 
        efisien, dan inklusif untuk mengatasi masalah seperti manajemen inventaris yang rumit, 
        antarmuka yang membingungkan, serta rendahnya tingkat kepercayaan transaksi.
      </p>
    </div>

    {/* Kolom Kanan: Design Goals Card (Warna Deep Teal sesuai palet P-700/P-800) */}
    <div className="overview-right">
      <div className="goals-card">
        <h3>Design Goals</h3>

        {/* Goal 1 */}
        <div className="goal-item">
          <div className="goal-icon">
            {/* Ikon Kilat */}
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
              <path d="M11 21L11.7227 13H5L13 3V11H19.5L11 21Z"></path>
            </svg>
          </div>
          <div className="goal-text">
            <h4>Efficiency First</h4>
            <p>Memangkas alur pengelolaan stok dan transaksi untuk meminimalkan kesalahan manual dan mempercepat proses bisnis.</p>
          </div>
        </div>

        {/* Goal 2 */}
        <div className="goal-item">
          <div className="goal-icon">
            {/* Ikon Aksesibilitas */}
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
              <path d="M12 2C13.1046 2 14 2.89543 14 4C14 5.10457 13.1046 6 12 6C10.8954 6 10 5.10457 10 4C10 2.89543 10.8954 2 12 2ZM4 9H7V22H9V15H11V22H13V15H15V22H17V9H20V7H4V9Z"></path>
            </svg>
          </div>
          <div className="goal-text">
            <h4>Inclusive Design</h4>
            <p>Antarmuka yang bersih, intuitif, dan ramah bagi pelaku usaha pemula yang memiliki keterbatasan literasi digital.</p>
          </div>
        </div>

        {/* Goal 3 */}
        <div className="goal-item">
          <div className="goal-icon">
            {/* Ikon Aman/Perisai untuk Trust */}
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
              <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22ZM11 7H13V13H11V7ZM11 15H13V17H11V15Z"></path>
            </svg>
          </div>
          <div className="goal-text">
            <h4>Trusted Ecosystem</h4>
            <p>Membangun identitas visual yang aman dan transparan untuk meningkatkan kepercayaan antara penjual dan pembeli.</p>
          </div>
        </div>

      </div>
    </div>

  </div>
</section>


      {/* ABOUT */}

      <section id="empathize" className="empathize-section">
  
  {/* Header Section */}
  <div className="empathize-header">
    <h2>1. Empathize</h2>
    <div className="title-line"></div>
    <p>
      Untuk memahami kebutuhan dan frustrasi pengguna, saya melakukan pendekatan empatik 
      melalui riset kualitatif terhadap pengguna aktif dan pelaku usaha UMKM.
    </p>
  </div>

  {/* Figma / FigJam Board Embed Container */}
  <div className="research-board-container">
    <div className="board-wrapper">
      {/* Kamu bisa pakai tag <iframe> kalau mau langsung interaktif dari Figma, 
          atau pakai tag <img> kalau cuma mau nampilin screenshot FigJam kamu */}
      <iframe 
        src="https://embed.figma.com/design/KiwTygykVmgSEqyK8zK6p0/Untitled?node-id=323-260&embed-host=share"
        allowFullScreen
        title="Shopora Research Board"
      ></iframe>
      
      {/* Alternatif jika ingin pakai gambar biasa (hapus iframe di atas, un-comment baris di bawah) */}
      {/* <img src="/images/figjam-research.png" alt="Shopora Research Board" className="board-img" /> */}
    </div>
  </div>

  {/* Grid Konten Bawah: Metodologi & Insights */}
  <div className="empathize-grid">
    
    {/* Kolom Kiri: Metodologi Riset */}
    <div className="empathize-card">
      <h3>Metodologi Riset</h3>
      <ul className="metode-list">
        <li>
          <strong>Wawancara Mandiri:</strong> Melakukan interview mendalam secara kualitatif terhadap partisipan mahasiswa/pelaku usaha untuk menggali pengalaman operasional.
        </li>
        <li>
          <strong>Observasi Langsung:</strong> Mengamati bagaimana pengguna berinteraksi dan mengelola produk menggunakan aplikasi e-commerce sejenis saat ini.
        </li>
        <li>
          <strong>Affinity Diagram:</strong> Mengelompokkan data mentah hasil riset ke dalam pola visual agar pain points utama lebih mudah dipetakan.
        </li>
      </ul>
    </div>

    {/* Kolom Kanan: Key Interview Insights */}
    <div className="empathize-card">
      <h3>Key Interview Insights</h3>
      <div className="insight-wrapper">
        
        <div className="insight-item">
          <h4>Keterlambatan Pengiriman & Stok:</h4>
          <p>Pelaku usaha sering mengalami kendala karena keterlambatan informasi pengiriman serta kesulitan mengelola manajemen stok barang secara instan.</p>
        </div>

        <div className="insight-item">
          <h4>Informasi Terlalu Padat:</h4>
          <p>Pengguna merasa terganggu dengan komentar atau elemen yang menumpuk saat berbelanja. Dibutuhkan opsi <em>"clear mode"</em> untuk menyembunyikan elemen dekoratif yang mengganggu.</p>
        </div>

        <div className="insight-item">
          <h4>Kepercayaan Ulasan Produk:</h4>
          <p>Konsumen sering ragu dengan keaslian ulasan toko. Mereka menginginkan bukti transparansi kualitas produk agar merasa aman saat bertransaksi.</p>
        </div>

        <div className="insight-item">
          <h4>Keterbatasan Literasi Digital:</h4>
          <p>Dibutuhkan antarmuka yang ramah bagi pemula tanpa alur navigasi berbelanja yang bertele-tele atau membingungkan.</p>
        </div>

      </div>
    </div>

  </div>
</section>

<section id="define" className="define-section">
  
  {/* Header Section */}
  <div className="define-header">
    <h2>2. Define</h2>
    <div className="title-line"></div>
    <p>Berdasarkan hasil empathy, saya mendefinisikan masalah inti dan merumuskan peluang solusi.</p>
  </div>

  <div className="define-container">
    
    {/* Grid Atas: Problem Statement & HMW */}
    <div className="define-top-grid">
      
      {/* Box 1: Problem Statement */}
      <div className="define-card">
        <span className="card-tag">PROBLEM STATEMENT</span>
        <p className="statement-text">
          "Pelaku UMKM dan penyedia jasa yang baru beralih ke digital memerlukan platform e-commerce 
          yang sederhana dan mudah dipahami, alur manajemen stok yang efisien, serta sistem transaksi 
          yang transparan, sehingga mereka dapat mengelola bisnis secara mandiri tanpa terhambat oleh keterbatasan literasi digital."
        </p>
      </div>

      {/* Box 2: How Might We */}
      <div className="define-card">
        <span className="card-tag">HOW MIGHT WE (HMW)</span>
        <ol className="hmw-list">
          <li>Bagaimana kita dapat merancang platform e-commerce yang sederhana dan mudah dipahami oleh pelaku usaha dengan literasi digital rendah?</li>
          <li>Bagaimana kita bisa mempermudah alur pengelolaan stok dan transaksi agar lebih efisien serta meminimalkan kesalahan manual?</li>
          <li>Bagaimana kita dapat membangun ekosistem transaksi yang aman dan transparan untuk meningkatkan kepercayaan antara penjual dan pembeli?</li>
        </ol>
      </div>

    </div>

    {/* Box Bawah: Prioritas Masalah (Full Width) */}
    <div className="define-card priority-card">
      <span className="card-tag">PRIORITAS MASALAH</span>
      <p className="priority-intro">
        Saya memprioritaskan fitur dengan dampak tertinggi (<strong>Highest Impact</strong>) dengan cakupan desain yang mampu di eksekusi.
      </p>
      
      <div className="priority-content">
        <h4>Top Priorities:</h4>
        <ul className="priority-list">
          <li>
            <strong>Simple Inventory Manager:</strong> Pengelolaan stok barang yang ringkas dan bebas ribet untuk penjual.
          </li>
          <li>
            <strong>Clear Mode Interface:</strong> Desain antarmuka yang bersih, fokus, dan tidak menampilkan informasi berlebihan.
          </li>
          <li>
            <strong>Trusted Review System:</strong> Sistem ulasan dan verifikasi toko yang transparan untuk mendongkrak kepercayaan pembeli.
          </li>
        </ul>
      </div>
    </div>

  </div>
</section>
<section id="ideate" className="ideate-section">
  
  {/* Header Section */}
  <div className="ideate-header">
    <h2>3. Ideate</h2>
    <div className="title-line"></div>
    <p>Tahap eksplorasi ide solusi, mulai dari brainstorming kasar hingga struktur aplikasi yang matang.</p>
  </div>

  <div className="ideate-container">
    
    {/* 1. Crazy 8's & Brainstorming */}
    <div className="ideate-block">
      <h3>Crazy 8's & Brainstorming</h3>
      <div className="ideate-media-box">
        <iframe 
          src="https://www.figma.com/embed?embed_host=share&url=https://www.figma.com/design/KiwTygykVmgSEqyK8zK6p0/Untitled?node-id=342-1026"
          allowFullScreen
          title="Crazy 8's & Brainstorming Shopora"
        ></iframe>
      </div>
    </div>

    {/* 2. Low-Fidelity Sketches */}
    <div className="ideate-block">
      <h3>Low-Fidelity Sketches</h3>
      <div className="ideate-media-box blue-border">
        {/* Silakan ganti URL di bawah dengan link share frame/section Lo-Fi kamu */}
        <iframe 
          src="https://embed.figma.com/design/8LtWlbspRvt7lMaRFx0g2x/Untitled?node-id=0-1&embed-host=share"
          allowFullScreen
          title="Low-Fidelity Sketches Shopora"
        ></iframe>
      </div>
    </div>

    {/* 3. User Flow */}
    <div className="ideate-block">
      <h3>User Flow</h3>
      <div className="ideate-media-box blue-border">
        {/* Silakan ganti URL di bawah dengan link share frame/section User Flow kamu */}
        <iframe 
          src="https://embed.figma.com/design/8LtWlbspRvt7lMaRFx0g2x/Untitled?node-id=345-25&embed-host=share" 
          allowFullScreen
          title="User Flow Shopora"
        ></iframe>
      </div>
    </div>

    {/* 4. UI Kit (Design System) */}
    <div className="ideate-block">
      <h3>UI Kit & Design System</h3>
      <div className="ideate-media-box cyan-border">
        {/* Silakan ganti URL di bawah dengan link share frame/section UI Kit kamu */}
        <iframe 
           src="https://embed.figma.com/design/KiwTygykVmgSEqyK8zK6p0/Untitled?node-id=805-1256&embed-host=share" 
          allowFullScreen
          title="UI Kit & Design System Shopora"
        ></iframe>
      </div>
    </div>

  </div>
</section>
<section id="prototype" className="prototype-section">
  
  {/* Header Section */}
  <div className="prototype-header">
    <h2>4. Prototype</h2>
    <div className="title-line"></div>
    <p>
      Saya membangun prototipe high-fidelity di Figma yang mencakup perjalanan pengguna utama: 
      <span> Login/Register</span>, <span>Beranda Toko</span>, <span>Manajemen Stok UMKM</span>, 
      <span>Keranjang Belanja</span>, <span>Metode Pembayaran</span>, hingga <span>Detail Transaksi </span>.
    </p>
  </div>

  {/* Figma Prototype Embed Box */}
  
{/* Figma Prototype Embed Box */}
<div className="prototype-container">
  <div className="prototype-embed-box">
    <iframe
      src="https://embed.figma.com/proto/8LtWlbspRvt7lMaRFx0g2x/Untitled?node-id=347-1088&scaling=scale-down&content-scaling=fixed&page-id=347%3A8&starting-point-node-id=347%3A1140&show-proto-sidebar=1&embed-host=share"
      allowFullScreen
      title="Shopora Interactive Prototype"
    ></iframe>
  </div>
</div>

{/* Tombol Buka Prototype */}
<div className="prototype-action">
  <a
    href="https://www.figma.com/proto/8LtWlbspRvt7lMaRFx0g2x/Untitled?node-id=347-1088"
    target="_blank"
    rel="noopener noreferrer"
    className="btn-figma-full"
  >
    Buka Prototype (Full Screen)
  </a>
</div>
</section>


{/* ==========================================
    5. TEST - SHOPORA
========================================== */}

<section id="testing" className="test-section">

  {/* HEADER */}
  <div className="ideate-header">
    <h2>5. Test</h2>
    <div className="test-line"></div>

    <p>
      Pengujian dilakukan untuk mengevaluasi
      kemudahan penggunaan Shopora dalam membantu
      pelaku UMKM mengelola toko dan konsumen
      melakukan aktivitas belanja secara efisien,
      nyaman, dan terpercaya.
    </p>

    <div className="test-task">
      <strong>Contoh Task:</strong>
      <p>
        "Sebagai pelaku UMKM, tambahkan produk,
        perbarui stok, dan pantau transaksi toko.
        Sebagai pembeli, cari produk, masukkan
        ke keranjang, dan lakukan checkout."
      </p>
    </div>
  </div>

  {/* KONTEN UTAMA */}
  <div className="test-container">

    {/* KOLOM KIRI */}
    <div className="test-left">

      <div className="test-photo-grid">
        <div className="test-photo">
          <img
            src="/images/testing-shopora-1.jpeg"
            alt="Pengujian aplikasi Shopora oleh pengguna"
          />
        </div>

        <div className="test-photo">
          <img
            src="/images/testing-shopora-2.jpeg"
            alt="Dokumentasi pengujian prototype Shopora"
          />
        </div>
      </div>

      <div className="test-profile">
        <h3>Widya Ony Yusnita Rahayu</h3>
        <p>Mahasiswa, 19 Tahun</p>
        <p>
          Widya adalah pengguna yang cerdas dan 
          selektif dalam berbelanja online.
        </p>
      </div>

      {/* FEEDBACK */}
      <div className="test-card">
        <h3>Feedback Pengguna</h3>

        
        <div className="feedback-item">
          <strong>Q1: Apakah fitur pengelolaan stok mudah digunakan?</strong>
          <p>
            Ya, fitur pengelolaan stok mudah digunakan karena
            memiliki tampilan yang sederhana, informasi yang
            jelas, serta memudahkan pengguna dalam menambahkan
            produk dan memperbarui jumlah stok.
          </p>
        </div>

        <div className="feedback-item">
          <strong>Q2: Apakah tampilan dan navigasi Shopora mudah dipahami?</strong>
          <p>
            Ya, tampilan Shopora menarik, modern, dan mudah
            dipahami. Susunan menu serta ikon membantu pengguna
            menemukan fitur yang dibutuhkan tanpa kesulitan.
          </p>
        </div>

        <div className="feedback-item">
          <strong>Q3: Apakah informasi transaksi memberikan rasa aman dan kepercayaan?</strong>
          <p>
            Ya, informasi transaksi disajikan secara jelas dan
            terstruktur sehingga pengguna dapat memahami detail
            pesanan, status pembayaran, serta proses pembelian
            dengan lebih nyaman dan percaya diri.
          </p>
        </div>

      </div>

    </div>

    {/* KOLOM KANAN */}
    <div className="test-right">

      {/* METODE TESTING */}
      <div className="test-card">
        <h3>Metode Testing</h3>

        <ul>
          <li>
            <strong>Metode:</strong> Usability Testing
          </li>
          <li>
            <strong>Teknik:</strong> Task-based Testing
            dan wawancara singkat
          </li>
          <li>
            <strong>Objek:</strong> Prototype Shopora
          </li>
          <li>
            <strong>Target:</strong> 1
          </li>
        </ul>
      </div>

      {/* HASIL PENGUJIAN */}
      <div className="test-card">
        <h3>Hasil Pengujian Task</h3>

        <div className="test-table-wrapper">
          <table className="test-table">
            <thead>
              <tr>
                <th>Task</th>
                <th>Status</th>
                <th>Fokus Evaluasi</th>
              </tr>
            </thead>

            
            <tbody>
              <tr>
                <td>Menambahkan produk</td>
                <td>
                  <span className="test-success">✅ Berhasil</span>
                </td>
                <td>Kemudahan pengelolaan toko</td>
              </tr>

              <tr>
                <td>Memperbarui stok</td>
                <td>
                  <span className="test-success">✅ Berhasil</span>
                </td>
                <td>Efisiensi inventaris</td>
              </tr>

              <tr>
                <td>Mencari produk</td>
                <td>
                  <span className="test-success">✅ Berhasil</span>
                </td>
                <td>Kemudahan navigasi</td>
              </tr>

              <tr>
                <td>Menambahkan ke keranjang</td>
                <td>
                  <span className="test-success">✅ Berhasil</span>
                </td>
                <td>Kenyamanan belanja</td>
              </tr>

              <tr>
                <td>Melakukan checkout</td>
                <td>
                  <span className="test-success">✅ Berhasil</span>
                </td>
                <td>Kejelasan transaksi</td>
              </tr>

              <tr>
                <td>Melihat detail transaksi</td>
                <td>
                  <span className="test-success">✅ Berhasil</span>
                </td>
                <td>Kepercayaan pengguna</td>
              </tr>
            </tbody>

          </table>
        </div>
      </div>

    </div>
  </div>

  {/* IMPROVEMENT */}
  <div className="test-improvement">

    <div className="test-card">
      <h3>Hasil & Perbaikan (Improvement)</h3>

      <div className="improvement-item">
        <strong className="before">Before:</strong>
        <p>
          Pengelolaan inventaris terasa rumit
          dan membutuhkan banyak langkah.
        </p>

        <strong className="after">After:</strong>
        <p>
          Menyediakan pengelolaan produk dan stok
          dengan tampilan yang lebih terstruktur.
        </p>
      </div>

      <div className="improvement-item">
        <strong className="before">Before:</strong>
        <p>
          Antarmuka dan navigasi membingungkan
          bagi pengguna dengan literasi digital
          terbatas.
        </p>

        <strong className="after">After:</strong>
        <p>
          Menyederhanakan navigasi dan memperjelas
          ikon serta fungsi setiap menu.
        </p>
      </div>

      <div className="improvement-item">
        <strong className="before">Before:</strong>
        <p>
          Informasi transaksi belum memberikan
          gambaran yang jelas kepada pembeli.
        </p>

        <strong className="after">After:</strong>
        <p>
          Memperjelas detail pesanan, status
          pembayaran, dan informasi transaksi.
        </p>
      </div>
    </div>

    <div className="test-card test-focus">
      <h3>Fokus Evaluasi</h3>

      <div className="focus-item">
        <span>01</span>
        <div>
          <strong>Manajemen Inventaris</strong>
          <p>Pengelolaan produk dan stok UMKM.</p>
        </div>
      </div>

      <div className="focus-item">
        <span>02</span>
        <div>
          <strong>Kemudahan Penggunaan</strong>
          <p>Antarmuka yang sederhana dan inklusif.</p>
        </div>
      </div>

      <div className="focus-item">
        <span>03</span>
        <div>
          <strong>Kepercayaan Transaksi</strong>
          <p>Informasi pesanan dan pembayaran yang jelas.</p>
        </div>
      </div>
    </div>

  </div>

  {/* KESIMPULAN */}
  <div className="test-conclusion">
    <h3>Kesimpulan</h3>

    <p>
      Shopora dirancang sebagai solusi e-commerce
      yang membantu pelaku UMKM dalam mengelola
      inventaris dan mempermudah konsumen dalam
      melakukan aktivitas belanja. Melalui proses
      pengujian, desain dan fitur Shopora dievaluasi
      untuk memastikan kemudahan penggunaan,
      efisiensi operasional, serta meningkatkan
      kepercayaan pengguna dalam bertransaksi.
    </p>
  </div>


</section>
<section id="creator" className="creator-section">
  
  {/* Header Section */}
  <div className="creator-header">
    <h2>Creator Profile</h2>
    <div className="title-line"></div>
  </div>

  {/* Card Profile Box */}
  <div className="creator-container">
    <div className="creator-card">
      
      {/* Frame Foto Bulat Lengkung */}
      <div className="avatar-box">
        {/* Ganti src dengan foto formal atau foto andalan kamu */}
        <img src="/images/foto-hayyu.jpeg" alt="Hayyu Adhini Wahida" className="avatar-img" />
      </div>

      {/* Identitas Diri */}
      <div className="creator-info">
        <h3>Hayyu Adhini Wahida</h3>
        <p className="creator-sub">253307039</p>
      </div>

      {/* Tombol Sosial Media / Kontak */}
      <div className="social-links">
        
      

        {/* GitHub */}
        <a href="https://github.com/USERNAME_KAMU" target="_blank" rel="noopener noreferrer" className="social-icon-btn github">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.725-1.41-1.235-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.93 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.83.57C20.565 21.795 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
          </svg>
        </a>

      </div>
    </div>
  </div>
</section>
<footer className="main-footer">
  {/* Teks hak cipta / kredit tipis di tengah */}
  <div className="footer-credit">
    <p>Designed with <span className="heart">❤</span> by Hayyu Adhini Wahida</p>
  </div>

  {/* Kontainer Teks Dekorasi Raksasa di Bagian Paling Bawah */}
  <div className="footer-big-text-wrapper">
    <h1 className="footer-big-text">Shopora</h1>
  </div>
</footer>
    </main>
  );
}