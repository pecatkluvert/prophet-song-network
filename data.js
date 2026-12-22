window.PROPHET_SONG_DATA = {
  factions: [
    { id: "keluarga-inti", label: "Keluarga Inti Stack", color: "#e07a5f" },
    { id: "keluarga-besar", label: "Keluarga Besar", color: "#f2cc8f" },
    { id: "serikat-hukum", label: "Serikat, Sahabat & Hukum", color: "#81b29a" },
    { id: "negara-gnsb", label: "Negara & GNSB", color: "#ef4444" },
    { id: "tempat-kerja", label: "Tempat Kerja (Lab)", color: "#60a5fa" },
    { id: "pelarian-tetangga", label: "Pelarian & Tetangga", color: "#c084fc" }
  ],
  nodes: [
    {
      id: "eilish",
      name: "Eilish Stack",
      faction: "keluarga-inti",
      importance: 24,
      role: "Ahli mikrobiologi & ibu dari empat anak",
      status: "Melarikan diri dari Irlandia bersama Molly dan Ben",
      summary: "Tokoh utama yang berusaha menjaga rutinitas rumah tangga di Dublin saat Irlandia tergelincir ke rezim otoriter.",
      arc: "Awalnya menolak desakan untuk mengungsi karena yakin Larry masih hidup dan akan pulang. Setelah kehilangan Mark dan Bailey serta menghadapi kota yang runtuh, ia akhirnya menempuh jalur penyelundupan demi menyelamatkan anak-anak yang tersisa."
    },
    {
      id: "larry",
      name: "Larry Stack",
      faction: "keluarga-inti",
      importance: 19,
      role: "Guru & Wakil Sekretaris Jenderal Serikat Guru Irlandia",
      status: "Dihilangkan secara paksa oleh GNSB",
      summary: "Suami Eilish yang aktif memimpin penolakan serikat guru terhadap undang-undang darurat pemerintah.",
      arc: "Setelah diinterogasi GNSB dan tetap memimpin aksi protes serikat, ia menghilang tanpa kejelasan hukum. Ketiadaannya menjadi pusat duka sekaligus alasan utama Eilish bertahan terlalu lama di Dublin."
    },
    {
      id: "mark",
      name: "Mark Stack",
      faction: "keluarga-inti",
      importance: 17,
      role: "Anak sulung (16 menjelang 17 tahun)",
      status: "Bergabung dengan kelompok pemberontak",
      summary: "Remaja yang tumbuh di tengah tekanan politik, pengawasan aparat, dan ancaman wajib militer.",
      arc: "Sempat disembunyikan agar tidak terseret wajib militer rezim, lalu memilih pergi meninggalkan rumah untuk ikut barisan pemberontak melawan pemerintah."
    },
    {
      id: "molly",
      name: "Molly Stack",
      faction: "keluarga-inti",
      importance: 16,
      role: "Putri keluarga Stack (14 tahun)",
      status: "Ikut mengungsi bersama Eilish dan Ben",
      summary: "Anak perempuan yang pendiam, peka terhadap ketegangan di rumah, dan tetap memelihara harapan.",
      arc: "Mengikatkan pita-pita putih pada pohon di taman rumah sebagai penanda menunggu kepulangan Larry sambil membantu Eilish menanggung beban rumah tangga."
    },
    {
      id: "bailey",
      name: "Bailey Stack",
      faction: "keluarga-inti",
      importance: 16,
      role: "Putra keluarga Stack (12–13 tahun)",
      status: "Tewas dalam tahanan negara",
      summary: "Anak laki-laki yang masa kecilnya terpotong oleh eskalasi kekerasan bersenjata di Dublin.",
      arc: "Terluka parah akibat serpihan ledakan saat konflik memuncak. Setelah dibawa untuk penanganan, ia berakhir tewas dalam tahanan negara dan mematahkan sisa harapan Eilish untuk bertahan."
    },
    {
      id: "ben",
      name: "Ben Stack",
      faction: "keluarga-inti",
      importance: 15,
      role: "Putra bungsu (bayi)",
      status: "Ikut mengungsi dalam gendongan Eilish",
      summary: "Bayi yang lahir tepat sebelum kekacauan politik melumpuhkan kehidupan sehari-hari keluarga Stack.",
      arc: "Menjadi jangkar emosional Eilish di tengah kelelahan ekstrem dan kehancuran kota hingga perjalanan pelarian keluar negeri."
    },
    {
      id: "simon",
      name: "Simon",
      faction: "keluarga-besar",
      importance: 14,
      role: "Ayah lanjut usia Eilish dan Áine",
      status: "Dievakuasi ke Kanada",
      summary: "Pria lansia di Dublin yang hidup dengan demensia di tengah situasi negara yang memburuk.",
      arc: "Ingatannya kerap kembali ke masa lalu sehingga ia kesulitan memahami krisis yang terjadi di sekitarnya sebelum akhirnya diberangkatkan ke Kanada."
    },
    {
      id: "aine",
      name: "Áine",
      faction: "keluarga-besar",
      importance: 16,
      role: "Adik perempuan Eilish (tinggal di Toronto)",
      status: "Menetap di Kanada & membiayai evakuasi",
      summary: "Kerabat yang mengamati kejatuhan Irlandia dari luar negeri dengan rasa cemas dan urgensi tinggi.",
      arc: "Terus mendesak Eilish agar segera meninggalkan Irlandia sejak awal krisis dan membiayai jaringan penyelundupan untuk mengevakuasi keluarga kakaknya."
    },
    {
      id: "jim",
      name: "Jim Sexton",
      faction: "serikat-hukum",
      importance: 13,
      role: "Rekan serikat guru & sahabat Larry",
      status: "Dihilangkan secara paksa oleh aparat",
      summary: "Aktivis serikat guru yang berjuang bersama Larry menentang pembatasan kebebasan sipil.",
      arc: "Ikut ditangkap dan menghilang bersama gelombang penindakan terhadap pengurus serikat, meninggalkan Carole dalam ketidakpastian yang sama dengan Eilish."
    },
    {
      id: "carole",
      name: "Carole Sexton",
      faction: "serikat-hukum",
      importance: 15,
      role: "Istri Jim & sahabat dekat Eilish",
      status: "Bertahan di Dublin dengan risiko tinggi",
      summary: "Sahabat yang berbagi beban psikologis karena suaminya sama-sama dihilangkan oleh negara.",
      arc: "Mengambil risiko besar dengan menyembunyikan Mark secara diam-diam di paviliun belakang rumahnya."
    },
    {
      id: "samantha",
      name: "Samantha",
      faction: "serikat-hukum",
      importance: 11,
      role: "Kekasih Mark",
      status: "Terpisah akibat situasi darurat",
      summary: "Bagian dari kehidupan remaja Mark yang masih terasa normal sebelum negara masuk ke konflik terbuka.",
      arc: "Menjadi ikatan emosional masa muda Mark sebelum ia masuk persembunyian dan bergabung dengan pemberontak."
    },
    {
      id: "michael",
      name: "Michael Given",
      faction: "serikat-hukum",
      importance: 12,
      role: "Pengacara Serikat Guru Irlandia",
      status: "Terbatas oleh lumpuhnya sistem hukum",
      summary: "Kuasa hukum serikat yang menangani perkara awal penangkapan anggota serikat.",
      arc: "Mewakili jalur hukum formal pada fase awal krisis saat pengadilan masih tampak bisa diandalkan."
    },
    {
      id: "anne",
      name: "Anne Devlin",
      faction: "serikat-hukum",
      importance: 12,
      role: "Pengacara pro bono",
      status: "Berjuang di ruang hukum yang makin sempit",
      summary: "Pendamping hukum sukarela bagi warga yang anggota keluarganya hilang ditahan aparat.",
      arc: "Membantu Eilish menelusuri prosedur hukum untuk mencari kejelasan nasib keluarganya di tengah tekanan rezim terhadap peradilan."
    },
    {
      id: "rory",
      name: "Rory O'Connor",
      faction: "serikat-hukum",
      importance: 10,
      role: "Mantan teman Larry",
      status: "Menjauh dari keluarga Stack",
      summary: "Kenalan lama yang menunjukkan bagaimana ketakutan politik mengikis solidaritas sosial.",
      arc: "Memilih menjaga jarak seiring meningkatnya pengawasan aparat terhadap siapa pun yang terkait dengan serikat."
    },
    {
      id: "stamp",
      name: "Detective Inspector John Stamp",
      faction: "negara-gnsb",
      importance: 18,
      role: "Perwira polisi rahasia GNSB",
      status: "Aktif memimpin penindakan rezim",
      summary: "Wajah birokrasi negara otoriter yang tenang, dingin, manipulatif, dan menuntut kepatuhan penuh.",
      arc: "Menginterogasi Larry sejak awal dan menjadi lawan utama Eilish dengan memutarbalikkan tanggung jawab negara menjadi kesalahan keluarga korban."
    },
    {
      id: "burke",
      name: "Detective Burke",
      faction: "negara-gnsb",
      importance: 12,
      role: "Detektif GNSB",
      status: "Aktif bertugas",
      summary: "Aparat penyelidik di bawah struktur polisi rahasia GNSB.",
      arc: "Terlibat dalam pengawasan dan tekanan lapangan terhadap keluarga yang dicap pembangkang."
    },
    {
      id: "ferris",
      name: "Garda Ferris",
      faction: "negara-gnsb",
      importance: 11,
      role: "Petugas di bawah struktur GNSB",
      status: "Aktif bertugas",
      summary: "Personel lapangan yang menjalankan pengamanan dan intimidasi aparat.",
      arc: "Memperkuat kehadiran negara yang terasa dekat dan mengawasi aktivitas warga sehari-hari."
    },
    {
      id: "timmons",
      name: "Garda Timmons",
      faction: "negara-gnsb",
      importance: 11,
      role: "Petugas di bawah struktur GNSB",
      status: "Aktif bertugas",
      summary: "Aparat pemeriksa yang beroperasi dalam jaringan pengawasan rezim.",
      arc: "Turut menjalankan pemeriksaan dan pengendalian ruang publik bersama satuan GNSB."
    },
    {
      id: "ruth",
      name: "Ruth Nolan",
      faction: "negara-gnsb",
      importance: 11,
      role: "Guru yang ditunjuk pemerintah",
      status: "Mengendalikan lingkungan sekolah",
      summary: "Simbol masuknya kontrol ideologis rezim ke dalam ruang kelas dan pendidikan.",
      arc: "Menggantikan posisi pengajar sesuai garis pemerintah saat serikat guru ditekan."
    },
    {
      id: "felsner",
      name: "Paul Felsner",
      faction: "tempat-kerja",
      importance: 14,
      role: "Manajer laboratorium tempat Eilish bekerja",
      status: "Berpihak pada National Alliance Party",
      summary: "Atasan Eilish yang memanfaatkan situasi politik untuk memperluas kendali di tempat kerja.",
      arc: "Menekan Eilish di lingkungan profesional seiring menguatnya loyalitas partisan di institusi kerja."
    },
    {
      id: "rohit",
      name: "Rohit Singh",
      faction: "tempat-kerja",
      importance: 11,
      role: "Rekan kerja Eilish di laboratorium",
      status: "Bekerja di bawah pengawasan politis",
