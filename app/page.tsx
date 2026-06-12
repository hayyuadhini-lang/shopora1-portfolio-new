export default function Home() {
  return (
    <main>

      <nav className="navbar">
    <div className="logo">
      <img src="/images/logoE.png" alt="Shopora Logo" />
      <span>Shopora</span>
    </div>

    <ul className="nav-links">
  <li><a href="#empathize">Empathize</a></li>
  <li><a href="#define">Define</a></li>
  <li><a href="#ideate">Ideate</a></li>
  <li><a href="#prototype">Prototype</a></li>
  <li><a href="#testing">Testing</a></li>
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

      <a href="#about" className="secondary-btn">
        Tentang Proyek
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
          src="https://www.figma.com/embed?embed_host=share&url=https://www.figma.com/design/KiwTygykVmgSEqyK8zK6p0/Untitled?node-id=MAU_DIISI_NODE_ID_LOFI"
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
          src="https://www.figma.com/embed?embed_host=share&url=https://www.figma.com/design/KiwTygykVmgSEqyK8zK6p0/Untitled?node-id=MAU_DIISI_NODE_ID_USERFLOW"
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
          src="https://www.figma.com/embed?embed_host=share&url=https://www.figma.com/design/KiwTygykVmgSEqyK8zK6p0/Untitled?node-id=MAU_DIISI_NODE_ID_UIKIT"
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
  <div className="prototype-container">
    <div className="prototype-embed-box">
      {/* Ganti LINK_PROTOTYPE_FIGMA_KAMU dengan link embed prototype dari Figma.
        Cara ambilnya: Di Figma klik Share -> Kanan bawah klik "Get embed code" -> Ambil isi src-nya saja.
      */}
      <iframe 
        src="https://www.figma.com/embed?embed_host=share&url=LINK_PROTOTYPE_FIGMA_KAMU" 
        allowFullScreen
        title="Shopora High-Fidelity Prototype"
      ></iframe>
    </div>
  </div>

  {/* Button Action Terbuka Full Screen */}
  <div className="prototype-action">
    <a 
      href="LINK_PROTOTYPE_FIGMA_KAMU" 
      target="_blank" 
      rel="noopener noreferrer" 
      className="btn-figma-full"
    >
      Buka di Figma (Full Screen)
    </a>
  </div>

</section>
<section id="testing" className="testing-section">
  
  {/* Header Section */}
  <div className="testing-header">
    <h2>5. Test</h2>
    <div className="title-line"></div>
    <p className="testing-intro">
      Saya berfokus pada masalah inti: memastikan kemudahan dan kenyamanan dalam pengelolaan produk serta transaksi.
    </p>
    <div className="task-box">
      <p><strong>Contoh Task:</strong> "Anda ingin menambahkan produk baru ke toko, mengelola jumlah stok yang tersedia, serta memastikan rincian status pengiriman barang terpantau dengan jelas."</p>
    </div>
  </div>

  {/* Main Content Container */}
  <div className="testing-container">
    
    {/* BARIS TENGAH: Grid 2 Kolom (Foto vs Detail Ringkasan & Tabel) */}
    <div className="testing-middle-grid">
      
      {/* Kolom Kiri: Participant Card */}
      <div className="participant-card">
        <div className="participant-img-box">
          {/* Ganti dengan foto narasumber/partisipan riset kamu */}
          <img src="/images/participant-shopora.png" alt="Partisipan Usability Testing" className="participant-img" />
        </div>
        <div className="participant-info">
          <h4>Widya Ony Y. R.</h4>
          <p className="meta">Mahasiswa, 20 Tahun</p>
          <p className="quote">"Baru mulai mencoba berjualan online tetapi sering bingung dengan alur aplikasi e-commerce yang terlalu ramai."</p>
        </div>
      </div>

      {/* Kolom Kanan: Bundling Metode & Tabel Hasil */}
      <div className="testing-right-content">
        
        {/* Card Metode */}
        <div className="testing-card method-card">
          <h4>Metode Testing</h4>
          <ul>
            <li><strong>Metode:</strong> Qualitative Testing</li>
            <li><strong>Teknik:</strong> Task-based testing + wawancara singkat</li>
            <li><strong>Jumlah Responden:</strong> 1 orang (Mahasiswa/Pelaku Usaha)</li>
          </ul>
        </div>

        {/* Card Tabel Hasil Pengujian */}
        <div className="testing-card table-card">
          <h4>Hasil Pengujian Task</h4>
          <div className="table-responsive">
            <table className="testing-table">
              <thead>
                <tr>
                  <th>Task</th>
                  <th>Status</th>
                  <th>Catatan</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Membuka App & Login</td>
                  <td><span className="badge success">✔ Berhasil</span></td>
                  <td>Mudah dipahami</td>
                </tr>
                <tr>
                  <td>Input Produk Baru</td>
                  <td><span className="badge success">✔ Berhasil</span></td>
                  <td>Alur pengisian jelas</td>
                </tr>
                <tr>
                  <td>Mengatur Jumlah Stok</td>
                  <td><span className="badge success">✔ Berhasil</span></td>
                  <td>Tombol ringkas</td>
                </tr>
                <tr>
                  <td>Mengaktifkan Clear Mode</td>
                  <td><span className="badge success">✔ Berhasil</span></td>
                  <td>Sangat membantu fokus</td>
                </tr>
                <tr>
                  <td>Cek Status Pengiriman</td>
                  <td><span className="badge success">✔ Berhasil</span></td>
                  <td>Informasi transparan</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>

    {/* BARIS BAWAH: Grid 2 Kolom (Feedback vs Perbaikan) */}
    <div className="testing-bottom-grid">
      
      {/* Boks Kiri: Feedback Pengguna */}
      <div className="testing-card feedback-card">
        <h4 className="feedback-title">Feedback Pengguna</h4>
        
        <div className="qa-item">
          <p className="question">Q1: Apakah mudah mengelola stok dan memantau kendala keterlambatan pengiriman?</p>
          <blockquote className="answer">
            "Alur input produknya simpel banget. Status pengirimannya juga langsung kelihatan di halaman utama dashboard toko."
          </blockquote>
        </div>

        <div className="qa-item">
          <p className="question">Q2: Bagian mana yang menurut Anda paling membingungkan?</p>
          <blockquote className="answer">
            "Tombol untuk mengaktifkan 'Clear Mode' di live stream awalnya agak tersembunyi, butuh waktu sedetik untuk mencari posisinya."
          </blockquote>
        </div>
      </div>

      {/* Boks Kanan: Hasil & Perbaikan */}
      <div className="testing-card improvement-card">
        <h4 className="improvement-title">Hasil & Perbaikan (Improvement)</h4>
        
        <div className="improvement-item">
          <p className="imp-before"><strong>Before:</strong> Tombol pengaturan "Clear Mode" diletakkan di dalam menu opsi lanjutan yang tersembunyi.</p>
          <p className="imp-after"><strong>After:</strong> Memindahkan ikon "Clear Mode" langsung ke barisan navigasi utama layar pemantauan agar bisa diakses secara instan sekali klik.</p>
        </div>
      </div>

    </div>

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
        <img src="/images/foto-hayyu.png" alt="Hayyu Adhini Wahida" className="avatar-img" />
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