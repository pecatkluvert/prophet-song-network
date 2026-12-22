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
      summary: "Ilmuwan sejawat Eilish yang menyaksikan perubahan iklim kerja di laboratorium.",
      arc: "Mencerminkan suasana tempat kerja yang makin hati-hati akibat politisasi lembaga."
    },
    {
      id: "alice",
      name: "Alice Dealy",
      faction: "tempat-kerja",
      importance: 11,
      role: "Rekan kerja Eilish di laboratorium",
      status: "Bekerja di bawah tekanan rezim",
      summary: "Kolega laboratorium yang berada di lingkaran kerja harian Eilish.",
      arc: "Menjadi bagian dari ruang profesional Eilish yang perlahan kehilangan rasa aman."
    },
    {
      id: "colm",
      name: "Colm Perry",
      faction: "tempat-kerja",
      importance: 11,
      role: "Rekan kerja Eilish di laboratorium",
      status: "Bekerja di bawah tekanan rezim",
      summary: "Rekan sejawat Eilish di laboratorium mikrobiologi.",
      arc: "Turut menggambarkan bagaimana kehidupan profesional warga ikut terhimpit kekuasaan partai."
    },
    {
      id: "maeve",
      name: "Maeve",
      faction: "pelarian-tetangga",
      importance: 14,
      role: "Agen penyelundupan bawah tanah",
      status: "Mengatur jalur keluar Irlandia",
      summary: "Operator pelarian yang disewa Áine untuk menyiapkan dokumen dan rute evakuasi.",
      arc: "Menghubungkan keluarga Stack dengan jaringan bawah tanah saat jalur keluar resmi sudah tertutup."
    },
    {
      id: "issam",
      name: "Issam",
      faction: "pelarian-tetangga",
      importance: 12,
      role: "Fasilitator jaringan pelarian",
      status: "Membantu perpindahan lintas blokade",
      summary: "Penghubung lapangan dalam jaringan penyelundupan manusia keluar dari zona konflik.",
      arc: "Membantu memfasilitasi pergerakan keluarga Stack melewati pemeriksaan dan situasi darurat."
    },
    {
      id: "dunne",
      name: "Miss Dunne",
      faction: "pelarian-tetangga",
      importance: 10,
      role: "Tetangga keluarga Stack di Dublin",
      status: "Bertahan di lingkungan permukiman",
      summary: "Warga sekitar yang mencerminkan berubahnya hubungan bertetangga menjadi serba waspada.",
      arc: "Menjadi latar sosial yang memperlihatkan kesunyian dan kecurigaan di jalanan perumahan."
    },
    {
      id: "anna",
      name: "Anna Zajac",
      faction: "pelarian-tetangga",
      importance: 10,
      role: "Tetangga di kawasan rumah Eilish",
      status: "Hidup di tengah krisis kota",
      summary: "Warga lingkungan tempat tinggal Eilish yang menghadapi memburuknya layanan dan keamanan.",
      arc: "Menggambarkan dampak harian krisis politik terhadap penduduk biasa di Dublin."
    },
    {
      id: "gerry",
      name: "Gerry Brennan",
      faction: "pelarian-tetangga",
      importance: 10,
      role: "Tetangga keluarga Stack di Dublin",
      status: "Hidup di bawah pengawasan negara",
      summary: "Tetangga yang ikut merasakan tekanan situasi darurat di kawasan permukiman.",
      arc: "Memperkuat potret komunitas lokal yang perlahan terpecah oleh rasa takut."
    }
  ],
  links: [
    { source: "eilish", target: "larry", type: "Pasangan", detail: "Suami-istri yang terpisah setelah Larry dihilangkan GNSB." },
    { source: "eilish", target: "mark", type: "Ibu & Anak", detail: "Eilish berusaha melindungi Mark dari wajib militer sebelum Mark memilih bergabung dengan pemberontak." },
    { source: "eilish", target: "molly", type: "Ibu & Anak", detail: "Molly mendampingi Eilish menjaga rumah hingga ikut melarikan diri keluar negeri." },
    { source: "eilish", target: "bailey", type: "Ibu & Anak", detail: "Kematian Bailey dalam tahanan negara menjadi titik balik yang memaksa Eilish pergi." },
    { source: "eilish", target: "ben", type: "Ibu & Anak", detail: "Bayi yang terus digendong Eilish sepanjang krisis dan pelarian." },
    { source: "eilish", target: "simon", type: "Anak & Ayah", detail: "Eilish mengurus Simon yang mengidap demensia sebelum dievakuasi ke Kanada." },
    { source: "eilish", target: "aine", type: "Saudara Kandung", detail: "Áine terus mendesak Eilish mengungsi dan membiayai jalur penyelundupan." },
    { source: "eilish", target: "carole", type: "Sahabat", detail: "Keduanya saling menguatkan karena suami mereka sama-sama dihilangkan negara." },
    { source: "eilish", target: "anne", type: "Klien & Pengacara", detail: "Anne membantu Eilish menempuh jalur hukum pro bono untuk mencari kejelasan nasib keluarga." },
    { source: "eilish", target: "stamp", type: "Lawan Utama", detail: "Stamp mewakili aparatur rezim yang menekan dan memanipulasi Eilish." },
    { source: "eilish", target: "felsner", type: "Bawahan & Atasan", detail: "Felsner memanfaatkan afiliasi politiknya untuk menekan Eilish di laboratorium." },
    { source: "eilish", target: "rohit", type: "Rekan Lab", detail: "Bekerja bersama di laboratorium di tengah suasana politisasi tempat kerja." },
    { source: "eilish", target: "alice", type: "Rekan Lab", detail: "Kolega harian Eilish di laboratorium mikrobiologi." },
    { source: "eilish", target: "colm", type: "Rekan Lab", detail: "Rekan kerja Eilish saat kendali partai makin masuk ke lembaga." },
    { source: "eilish", target: "maeve", type: "Pelarian", detail: "Maeve mengatur dokumen dan jalur pelarian Eilish bersama anak-anaknya." },
    { source: "eilish", target: "dunne", type: "Tetangga", detail: "Tetangga di lingkungan rumah Eilish yang makin tertutup." },
    { source: "eilish", target: "anna", type: "Tetangga", detail: "Hidup bertetangga di tengah memburuknya kondisi kota Dublin." },
    { source: "eilish", target: "gerry", type: "Tetangga", detail: "Tetangga keluarga Stack yang ikut terdampak pengawasan negara." },
    { source: "larry", target: "jim", type: "Rekan Serikat", detail: "Sama-sama pengurus serikat guru yang ditangkap dan dihilangkan aparat." },
    { source: "larry", target: "michael", type: "Pengacara Serikat", detail: "Michael menangani perkara hukum awal penangkapan anggota serikat guru." },
    { source: "larry", target: "rory", type: "Mantan Teman", detail: "Rory menjauh ketika tekanan politik terhadap aktivis serikat meningkat." },
    { source: "larry", target: "stamp", type: "Interogator", detail: "Stamp menginterogasi Larry sebelum penangkapan dan penghilangannya." },
    { source: "larry", target: "ruth", type: "Pengganti Rezim", detail: "Ruth ditunjuk pemerintah untuk mengendalikan sekolah saat serikat guru ditekan." },
    { source: "mark", target: "samantha", type: "Kekasih", detail: "Hubungan remaja Mark sebelum ia bersembunyi dan masuk pemberontakan." },
    { source: "mark", target: "carole", type: "Melindungi", detail: "Carole diam-diam menyembunyikan Mark di paviliun belakang rumahnya." },
    { source: "jim", target: "carole", type: "Pasangan", detail: "Suami-istri yang dipisahkan oleh penghilangan paksa aktivis serikat." },
    { source: "aine", target: "simon", type: "Anak & Ayah", detail: "Simon dievakuasi ke Kanada tempat Áine tinggal." },
    { source: "aine", target: "maeve", type: "Penyewa Jasa", detail: "Áine membiayai Maeve untuk mengevakuasi keluarga Eilish." },
    { source: "maeve", target: "issam", type: "Jaringan Pelarian", detail: "Bekerja sama memfasilitasi perpindahan pengungsi melewati blokade." },
    { source: "stamp", target: "burke", type: "Komando GNSB", detail: "Burke beroperasi di bawah struktur polisi rahasia GNSB." },
    { source: "stamp", target: "ferris", type: "Komando GNSB", detail: "Ferris menjalankan tekanan lapangan dalam satuan GNSB." },
    { source: "stamp", target: "timmons", type: "Komando GNSB", detail: "Timmons bertugas pada pengamanan dan pemeriksaan rezim." }
  ],
  timeline: [
    {
      id: "tl-1",
      part: "Awal Krisis",
      period: "Malam Penangkapan",
      title: "Interogasi & Pengawasan terhadap Larry",
      desc: "Detective Inspector John Stamp dan aparat GNSB mendatangi rumah keluarga Stack untuk menginterogasi Larry terkait aktivitasnya di serikat guru.",
      characters: ["eilish", "larry", "stamp", "burke"]
    },
    {
      id: "tl-2",
      part: "Awal Krisis",
      period: "Gelombang Protes",
      title: "Aksi Serikat Guru & Penghilangan Paksa",
      desc: "Larry bersama Jim Sexton tetap turun memprotes undang-undang darurat pemerintah hingga keduanya ditangkap dan dihilangkan tanpa kejelasan hukum.",
      characters: ["larry", "jim", "carole", "michael", "rory", "eilish"]
    },
    {
      id: "tl-3",
      part: "Tekanan Meningkat",
      period: "Jalur Hukum & Kerja",
      title: "Upaya Hukum & Politisasi Tempat Kerja",
      desc: "Eilish mencari kejelasan nasib Larry lewat pengacara pro bono Anne Devlin sambil menghadapi tekanan dari atasannya, Paul Felsner, di laboratorium.",
      characters: ["eilish", "anne", "felsner", "rohit", "alice", "colm", "ruth"]
    },
    {
      id: "tl-4",
      part: "Persembunyian",
      period: "Ancaman Wajib Militer",
      title: "Mark Disembunyikan lalu Bergabung Pemberontak",
      desc: "Untuk menghindari wajib militer rezim, Mark sempat disembunyikan Carole di paviliun belakang rumahnya sebelum akhirnya pergi meninggalkan rumah.",
      characters: ["mark", "carole", "samantha", "eilish", "molly"]
    },
    {
      id: "tl-5",
      part: "Keretakan Keluarga",
      period: "Desakan Mengungsi",
      title: "Evakuasi Simon & Peringatan Áine",
      desc: "Áine dari Kanada terus mendesak Eilish segera pergi. Ayah mereka, Simon, yang mengidap demensia akhirnya diberangkatkan ke Kanada.",
      characters: ["aine", "simon", "eilish", "ben", "molly"]
    },
    {
      id: "tl-6",
      part: "Titik Balik",
      period: "Konflik Terbuka",
      title: "Luka Bailey & Kematian dalam Tahanan",
      desc: "Saat situasi Dublin makin tak terkendali, Bailey terluka akibat serpihan ledakan dan berakhir tewas dalam tahanan negara, mematahkan sisa harapan Eilish untuk bertahan.",
      characters: ["eilish", "bailey", "molly", "ben", "stamp"]
    },
    {
      id: "tl-7",
      part: "Akhir Novel",
      period: "Jalur Penyelundupan",
      title: "Pelarian Bersama Molly dan Ben",
      desc: "Dengan bantuan biaya dari Áine serta jaringan penyelundupan Maeve dan Issam, Eilish akhirnya membawa Molly dan Ben meninggalkan Irlandia.",
      characters: ["eilish", "molly", "ben", "aine", "maeve", "issam"]
    }
  ]
};
```[cite: 5, 12]
