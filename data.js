window.PROPHET_SONG_DATA = {
  factions: [
    {
      id: "keluarga-inti",
      label: "Keluarga Inti",
      color: "#f59e0b"
    },
    {
      id: "keluarga-luas",
      label: "Keluarga Besar & Teman",
      color: "#38bdf8"
    },
    {
      id: "serikat-hukum",
      label: "Serikat & Jalur Hukum",
      color: "#a78bfa"
    },
    {
      id: "rekan-kerja",
      label: "Rekan Kerja & Tetangga",
      color: "#34d399"
    },
    {
      id: "aparatur-negara",
      label: "Aparatur Negara (GNSB)",
      color: "#f87171"
    },
    {
      id: "pelarian-perlawanan",
      label: "Pelarian & Jalur Keluar",
      color: "#fb923c"
    }
  ],
  nodes: [
    {
      id: "eilish",
      name: "Eilish Stack",
      faction: "keluarga-inti",
      role: "Ahli mikrobiologi & ibu empat anak",
      status: "Bertahan hingga pelarian",
      importance: 20,
      summary: "Tokoh utama di Dublin yang berjuang menjaga keluarganya tetap utuh di tengah runtuhnya kebebasan sipil dan eskalasi konflik.",
      arc: "Menghadapi hilangnya Larry, wajib militer Mark, memburuknya kondisi Simon, luka serta kematian Bailey, hingga akhirnya membawa Molly dan Ben meninggalkan negara."
    },
    {
      id: "larry",
      name: "Larry Stack",
      faction: "keluarga-inti",
      role: "Wakil Sekretaris Jenderal serikat guru & ayah",
      status: "Ditahan / Menghilang",
      importance: 16,
      summary: "Suami Eilish yang aktif membela hak guru dan menolak menandatangani pengakuan palsu atas tuduhan hasutan.",
      arc: "Diinterogasi aparat GNSB, ikut aksi protes serikat guru, lalu ditangkap dan menghilang tanpa kejelasan hukum."
    },
    {
      id: "mark",
      name: "Mark Stack",
      faction: "keluarga-inti",
      role: "Anak sulung Eilish & Larry (sekitar 16 tahun)",
      status: "Bergabung dengan pemberontak",
      importance: 15,
      summary: "Remaja yang rencana masa depannya terhenti akibat wajib militer negara dan menolak tinggal diam melihat kekerasan rezim.",
      arc: "Disembunyikan di rumah Carole untuk menghindari wajib militer sebelum akhirnya pergi bergabung dengan pasukan pemberontak."
    },
    {
      id: "molly",
      name: "Molly Stack",
      faction: "keluarga-inti",
      role: "Anak kedua Eilish & Larry (sekitar 14 tahun)",
      status: "Mengungsi bersama ibu",
      importance: 14,
      summary: "Putri remaja yang merasakan tekanan berat akibat hilangnya sang ayah dan memantau berlalunya waktu dengan pita putih.",
      arc: "Mengalami tekanan emosional sepanjang krisis di Dublin sebelum ikut melarikan diri bersama Eilish dan Ben."
    },
    {
      id: "bailey",
      name: "Bailey Stack",
      faction: "keluarga-inti",
      role: "Anak ketiga Eilish & Larry (sekitar 12 tahun)",
      status: "Tewas dalam tahanan",
      importance: 14,
      summary: "Anak laki-laki yang kesulitan memahami situasi politik yang memburuk dan sangat rentan terhadap kekerasan di jalanan.",
      arc: "Terluka akibat serpihan ledakan saat konflik terbuka memuncak dan meninggal dunia dalam tahanan."
    },
    {
      id: "ben",
      name: "Ben Stack",
      faction: "keluarga-inti",
      role: "Anak bungsu Eilish & Larry (bayi)",
      status: "Mengungsi bersama ibu",
      importance: 12,
      summary: "Bayi yang bergantung penuh pada perawatan harian Eilish di tengah situasi darurat dan pertempuran kota.",
      arc: "Tetap bersama Eilish sepanjang krisis dan ikut dibawa dalam perjalanan pelarian ke luar negeri."
    },
    {
      id: "simon",
      name: "Simon",
      faction: "keluarga-luas",
      role: "Ayah Eilish & Áine",
      status: "Dievakuasi ke Kanada",
      importance: 13,
      summary: "Lansia yang mengalami demensia dan sempat hidup sendiri sebelum situasi kota makin berbahaya.",
      arc: "Mengalami kebingungan akibat demensia di tengah konflik lalu akhirnya diberangkatkan ke Kanada bersama Áine."
    },
    {
      id: "aine",
      name: "Áine",
      faction: "keluarga-luas",
      role: "Adik Eilish yang tinggal di Kanada",
      status: "Membantu evakuasi keluarga",
      importance: 13,
      summary: "Saudara perempuan Eilish yang memantau memburuknya keadaan di Irlandia dari jauh dan berulang kali mendesak keluarga pergi.",
      arc: "Mengupayakan evakuasi Simon ke Kanada serta membantu biaya dan jalur pelarian Eilish, Molly, dan Ben."
    },
    {
      id: "carole",
      name: "Carole Sexton",
      faction: "keluarga-luas",
      role: "Sahabat Eilish & istri Jim Sexton",
      status: "Terlibat dalam krisis keluarga",
      importance: 12,
      summary: "Sahabat dekat Eilish yang juga merasakan dampak penangkapan suaminya serta membantu menyembunyikan Mark.",
      arc: "Menyembunyikan Mark sementara di paviliun belakang rumahnya sebelum Mark pergi bergabung dengan pemberontak."
    },
    {
      id: "samantha",
      name: "Samantha",
      faction: "keluarga-luas",
      role: "Pacar Mark",
      status: "Terkait lingkaran Mark",
      importance: 9,
      summary: "Kekasih muda Mark di masa awal krisis ketika kehidupan remaja mereka mulai terganggu oleh situasi negara.",
      arc: "Muncul dalam fase awal cerita sebelum Mark mengambil jalan persembunyian dan perlawanan."
    },
    {
      id: "jim",
      name: "Jim Sexton",
      faction: "serikat-hukum",
      role: "Rekan serikat guru Larry & suami Carole",
      status: "Ditahan / Dihilangkan",
      importance: 11,
      summary: "Rekan seperjuangan Larry dalam aksi protes serikat guru menentang kebijakan darurat pemerintah.",
      arc: "Turun bersama Larry dalam gelombang protes dan ikut ditangkap serta dihilangkan tanpa kejelasan hukum."
    },
    {
      id: "michael",
      name: "Michael Given",
      faction: "serikat-hukum",
      role: "Pengacara serikat",
      status: "Terkait penanganan kasus serikat",
      importance: 9,
      summary: "Pengacara yang berkaitan dengan urusan hukum serikat dan situasi anggota yang terdampak tindakan aparat.",
      arc: "Menjadi salah satu rujukan jalur hukum terkait kasus serikat."
    },
    {
      id: "anne",
      name: "Anne Devlin",
      faction: "serikat-hukum",
      role: "Pengacara pro bono",
      status: "Membantu pencarian informasi hukum",
      importance: 11,
      summary: "Pengacara yang dihubungi Eilish untuk mencari kejelasan nasib dan status hukum Larry.",
      arc: "Mendampingi upaya Eilish menelusuri keberadaan Larry di tengah pembatasan informasi oleh negara."
    },
    {
      id: "felsner",
      name: "Paul Felsner",
      faction: "rekan-kerja",
      role: "Atasan / rekan kerja Eilish di laboratorium",
      status: "Tekanan politik di tempat kerja",
      importance: 10,
      summary: "Sosok di lingkungan kerja Eilish yang membawa nuansa politik dan tekanan saat situasi negara memanas.",
      arc: "Menjadi bagian dari dinamika dan tekanan yang dihadapi Eilish di tempat kerja."
    },
    {
      id: "rohit",
      name: "Rohit Singh",
      faction: "rekan-kerja",
      role: "Rekan kerja Eilish",
      status: "Rekan laboratorium",
      importance: 9,
      summary: "Rekan kerja Eilish di lingkungan profesionalnya saat suasana sosial dan politik makin tegang.",
      arc: "Muncul dalam dinamika tempat kerja Eilish di fase awal dan tengah krisis."
    },
    {
      id: "alice",
      name: "Alice Dealy",
      faction: "rekan-kerja",
      role: "Rekan kerja Eilish",
      status: "Rekan laboratorium",
      importance: 9,
      summary: "Rekan kerja Eilish yang berada di lingkaran profesional yang sama.",
      arc: "Muncul dalam rangkaian peristiwa yang berkaitan dengan pekerjaan Eilish."
    },
    {
      id: "colm",
      name: "Colm Perry",
      faction: "rekan-kerja",
      role: "Rekan kerja Eilish",
      status: "Rekan laboratorium",
      importance: 9,
      summary: "Rekan kerja Eilish di tempat kerja ketika politisasi dan ketegangan mulai merembes ke ruang profesional.",
      arc: "Tercatat dalam konteks lingkungan kerja Eilish selama krisis berlangsung."
    },
    {
      id: "ruth",
      name: "Ruth Nolan",
      faction: "rekan-kerja",
      role: "Guru yang ditunjuk pemerintah",
      status: "Terkait perubahan sistem",
      importance: 9,
      summary: "Tokoh yang berkaitan dengan perubahan peran dan penunjukan di sektor pendidikan pada masa kekuasaan rezim.",
      arc: "Muncul seiring perubahan institusional dan tekanan sosial yang meluas."
    },
    {
      id: "rory",
      name: "Rory O'Connor",
      faction: "keluarga-luas",
      role: "Mantan teman Larry",
      status: "Terkait lingkaran lama",
      importance: 9,
      summary: "Kenalan lama Larry yang muncul dalam konteks hubungan sosial dan dampak krisis terhadap lingkungan sekitar.",
      arc: "Tercatat dalam jaringan kenalan Larry pada masa gejolak awal."
    },
    {
      id: "stamp",
      name: "John Stamp",
      faction: "aparatur-negara",
      role: "Detective Inspector GNSB",
      status: "Aparat aktif",
      importance: 14,
      summary: "Perwira polisi rahasia/keamanan negara yang mendatangi rumah keluarga Stack dan terlibat dalam tekanan terhadap keluarga.",
      arc: "Memimpin kedatangan awal untuk menginterogasi Larry dan tetap hadir dalam fase krisis lanjutan."
    },
    {
      id: "burke",
      name: "Burke",
      faction: "aparatur-negara",
      role: "Detektif GNSB",
      status: "Aparat aktif",
      importance: 10,
      summary: "Detektif yang mendampingi pemeriksaan dan pengawasan terhadap keluarga Stack.",
      arc: "Hadir bersama Stamp saat awal interogasi terkait aktivitas Larry."
    },
    {
      id: "maeve",
      name: "Maeve",
      faction: "pelarian-perlawanan",
      role: "Penghubung jalur penyelundupan / pelarian",
      status: "Membantu pelarian",
      importance: 11,
      summary: "Kontak yang berperan dalam mengatur jalur keluar bagi keluarga yang ingin menyelamatkan diri dari negara.",
      arc: "Terlibat dalam upaya membantu Eilish membawa Molly dan Ben meninggalkan Irlandia."
    },
    {
      id: "issam",
      name: "Issam",
      faction: "pelarian-perlawanan",
      role: "Penghubung jalur penyelundupan / pelarian",
      status: "Membantu pelarian",
      importance: 11,
      summary: "Sosok dalam jaringan penyelundupan yang membantu memfasilitasi perjalanan keluar dari wilayah konflik.",
      arc: "Membantu jalur pelarian Eilish bersama Molly dan Ben menuju batas negara dan laut."
    }
  ],
  links: [
    { source: "eilish", target: "larry", type: "Pasangan", detail: "Suami istri yang menghadapi krisis negara dari posisi berbeda." },
    { source: "eilish", target: "mark", type: "Ibu & Anak", detail: "Eilish berusaha melindungi Mark dari wajib militer dan bahaya konflik." },
    { source: "eilish", target: "molly", type: "Ibu & Anak", detail: "Bersama-sama menghadapi tekanan psikologis dan perjalanan mengungsi." },
    { source: "eilish", target: "bailey", type: "Ibu & Anak", detail: "Eilish berjuang mencari dan menolong Bailey saat pertempuran memuncak." },
    { source: "eilish", target: "ben", type: "Ibu & Anak", detail: "Eilish merawat Ben yang masih bayi di tengah situasi darurat." },
    { source: "eilish", target: "simon", type: "Anak & Ayah", detail: "Eilish mengkhawatirkan kondisi ayahnya yang mengidap demensia." },
    { source: "eilish", target: "aine", type: "Kakak & Adik", detail: "Áine terus mendesak Eilish mengungsi dan membantu jalur pelarian." },
    { source: "eilish", target: "carole", type: "Sahabat", detail: "Saling menguatkan di tengah krisis dan membantu menyembunyikan Mark." },
    { source: "eilish", target: "anne", type: "Klien & Pengacara", detail: "Eilish meminta bantuan hukum pro bono terkait nasib Larry." },
    { source: "eilish", target: "felsner", type: "Rekan Kerja", detail: "Berinteraksi di laboratorium di tengah tekanan politik." },
    { source: "eilish", target: "rohit", type: "Rekan Kerja", detail: "Rekan kerja di lingkungan profesional Eilish." },
    { source: "eilish", target: "alice", type: "Rekan Kerja", detail: "Rekan kerja di lingkungan profesional Eilish." },
    { source: "eilish", target: "colm", type: "Rekan Kerja", detail: "Rekan kerja di lingkungan profesional Eilish." },
    { source: "eilish", target: "ruth", type: "Konteks Sosial", detail: "Terkait dinamika peran dan kebijakan pada masa krisis." },
    { source: "eilish", target: "stamp", type: "Konfrontasi", detail: "Berhadapan dengan aparat GNSB terkait pengawasan dan penangkapan." },
    { source: "eilish", target: "maeve", type: "Jalur Pelarian", detail: "Membantu mengatur jalan keluar dari Irlandia." },
    { source: "eilish", target: "issam", type: "Jalur Pelarian", detail: "Membantu memfasilitasi pelarian bersama Molly dan Ben." },
    { source: "larry", target: "jim", type: "Rekan Serikat", detail: "Bersama-sama menyuarakan protes serikat guru hingga ditangkap." },
    { source: "larry", target: "michael", type: "Klien & Pengacara", detail: "Terkait pendampingan hukum serikat." },
    { source: "larry", target: "rory", type: "Kenalan Lama", detail: "Mantan teman dalam lingkaran sosial Larry." },
    { source: "larry", target: "stamp", type: "Interogasi", detail: "Diperiksa dan diawasi oleh aparat GNSB." },
    { source: "larry", target: "burke", type: "Interogasi", detail: "Diperiksa oleh detektif GNSB terkait aktivitas serikat." },
    { source: "mark", target: "carole", type: "Perlindungan", detail: "Mark sempat disembunyikan di rumah Carole untuk menghindari wajib militer." },
    { source: "mark", target: "samantha", type: "Hubungan", detail: "Pacar Mark pada masa awal gejolak." },
    { source: "jim", target: "carole", type: "Pasangan", detail: "Suami istri yang terdampak penangkapan dan represi negara." },
    { source: "simon", target: "aine", type: "Ayah & Anak", detail: "Simon akhirnya diberangkatkan ke Kanada tempat Áine tinggal." },
    { source: "molly", target: "ben", type: "Kakak & Adik", detail: "Bersama-sama ikut dalam perjalanan mengungsi bersama Eilish." },
    { source: "bailey", target: "stamp", type: "Dampak Krisis", detail: "Terjadi dalam konteks eskalasi tindakan aparat dan konflik kota." },
    { source: "maeve", target: "issam", type: "Jaringan Pelarian", detail: "Sama-sama terlibat dalam jalur keluar keluarga pengungsi." }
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
