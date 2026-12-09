// =========================================================================================
// 1. DATA SOAL (DISIMPAN SEBAGAI VARIABEL JAVASCRIPT)
// Tambahkan field 'rationale' (Pembahasan) untuk umpan balik instan.
// =========================================================================================

const dataSoal = [
  
 
  {
    "id": 1,
    "soal": "Sudut yang dibentuk ketika mata bergerak ke kiri terjauh dan ke kanan terjauh disebut dengan ....",
    "opsi_a": "kecerahan",
    "opsi_b": "luminansi",
    "opsi_c": "medan penglihatan",
    "opsi_d": "sudut dan ketajaman penglihatan",
    "jawaban": "C",
    "rationale": "Medan penglihatan adalah jangkauan area yang dapat dilihat oleh mata."
  },
  {
    "id": 2,
    "soal": "Bagaimana lingkungan sosial mempengaruhi penggunaan komputer?",
    "opsi_a": "Tidak ada pengaruh lingkungan sosial terhadap penggunaan komputer",
    "opsi_b": "Lingkungan sosial hanya mempengaruhi aktivitas di luar komputer",
    "opsi_c": "Lingkungan sosial dapat mempengaruhi cara manusia menggunakan komputer",
    "opsi_d": "Lingkungan sosial hanya mempengaruhi aspek keamanan komputer",
    "jawaban": "C",
    "rationale": "Lingkungan sosial dapat mempengaruhi kebiasaan, perilaku, dan cara seseorang menggunakan komputer."
  },
  {
    "id": 3,
    "soal": "Apa langkah pertama yang harus kita ambil saat merancang siklus tindakan eksekusi/evaluasi?",
    "opsi_a": "Melakukan evaluasi awal",
    "opsi_b": "Mengidentifikasi masalah atau kebutuhan",
    "opsi_c": "Mengevaluasi hasil akhir",
    "opsi_d": "Menyusun laporan akhir",
    "jawaban": "B",
    "rationale": "Langkah pertama adalah mengidentifikasi masalah atau kebutuhan sebelum melakukan perancangan dan evaluasi."
  },
  {
    "id": 4,
    "soal": "Komponen utama dalam kerangka kerja interaksi yang menggunakan bahasa mesin adalah ....",
    "opsi_a": "Pengguna (P)",
    "opsi_b": "Masukan (M)",
    "opsi_c": "Sistem (S)",
    "opsi_d": "Keluaran (K)",
    "jawaban": "C",
    "rationale": "Sistem merupakan komponen komputer yang menjalankan proses interaksi dengan pengguna."
  },
  {
    "id": 5,
    "soal": "Model mental bersifat ....",
    "opsi_a": "Parsial",
    "opsi_b": "Stabil",
    "opsi_c": "Konsisten",
    "opsi_d": "Ilmiah",
    "jawaban": "A",
    "rationale": "Model mental bersifat parsial karena pemahaman seseorang terhadap suatu sistem tidak selalu mencakup seluruh bagian sistem."
  },
  {
    "id": 6,
    "soal": "Ketika seorang mahasiswa sedang melihat ikon keranjang sampah, dan kemudian mahasiswa tersebut langsung tahu cara menggunakannya, karena pernah mempelajari cara kerja keranjang sampah yang sederhana, hal ini merupakan penerapan paradigma ....",
    "opsi_a": "Idiomatic",
    "opsi_b": "Metaphoric",
    "opsi_c": "Implementation-centric",
    "opsi_d": "Affordance",
    "jawaban": "B",
    "rationale": "Metaphoric menggunakan perumpamaan benda atau konsep yang dikenal dalam kehidupan nyata untuk membantu pengguna memahami antarmuka."
  },
  {
    "id": 7,
    "soal": "Apa dampak dari eksperimen yang tidak dapat dianalisis dalam perancangan system ....",
    "opsi_a": "Selalu memberikan hasil yang akurat",
    "opsi_b": "Tidak memiliki dampak pada perancangan sistem",
    "opsi_c": "Dapat membuat pengambilan keputusan sulit",
    "opsi_d": "Selalu memberikan data yang berguna",
    "jawaban": "C",
    "rationale": "Eksperimen yang tidak dapat dianalisis menyulitkan pengambilan keputusan karena hasilnya tidak dapat digunakan sebagai dasar evaluasi."
  },
  {
    "id": 8,
    "soal": "Penyajian secara visual pada kepuasan berinteraksi, dapat digunakan untuk menunjukkan suatu perubahan yang bersifat eksplisit. Kepuasan berinteraksi tersebut, termasuk ke dalam aturan ....",
    "opsi_a": "Pencegahan dan penanganan kesalahan",
    "opsi_b": "Konsistensi",
    "opsi_c": "Umpan balik yang informatif",
    "opsi_d": "Pembalikan tindakan yang mudah",
    "jawaban": "C",
    "rationale": "Umpan balik yang informatif memberikan informasi kepada pengguna mengenai perubahan atau hasil dari tindakan yang dilakukan."
  },
  {
    "id": 9,
    "soal": "Mengapa kriteria mudah diingat adalah kriteria penting dalam menilai kebergunaan suatu sistem, hal tersebut karena ....",
    "opsi_a": "Sistem harus mengingat preferensi pengguna",
    "opsi_b": "Pengguna harus mengingat seluruh antarmuka sistem",
    "opsi_c": "Sistem harus dapat digunakan kembali tanpa kesulitan setelah waktu tertentu",
    "opsi_d": "Pengguna harus dapat mencatat catatan mereka",
    "jawaban": "C",
    "rationale": "Mudah diingat berarti pengguna dapat menggunakan kembali sistem dengan mudah meskipun sudah lama tidak menggunakannya."
  },
  {
    "id": 10,
    "soal": "Salah satu cara suatu tutorial online membantu pengguna dalam memahami sistem yang lebih kompleks, yaitu dengan memberikan ....",
    "opsi_a": "Bantuan langsung saat diperlukan",
    "opsi_b": "Perangkat keras tambahan secara grafis",
    "opsi_c": "Koneksi internet yang lebih cepat",
    "opsi_d": "Diskon besar-besaran",
    "jawaban": "A",
    "rationale": "Tutorial online dapat memberikan bantuan langsung ketika pengguna membutuhkan panduan dalam memahami sistem."
  },
  {
    "id": 11,
    "soal": "Siapa yang dapat melakukan uji kebergunaan?",
    "opsi_a": "Hanya perancang/pengembang sistem",
    "opsi_b": "Hanya ahli AMK (Analisis Multi Kriteria)",
    "opsi_c": "Hanya wakil pengguna akhir",
    "opsi_d": "Semua jawaban benar",
    "jawaban": "D",
    "rationale": "Uji kebergunaan dapat melibatkan perancang sistem, ahli evaluasi, dan wakil pengguna akhir."
  },
  {
    "id": 12,
    "soal": "Bagaimana teknik pemilihan kartu dan evaluasi heuristik dapat saling melengkapi dalam uji kebergunaan?",
    "opsi_a": "Keduanya tidak saling melengkapi",
    "opsi_b": "Keduanya berfokus pada hal yang sama",
    "opsi_c": "Pemilihan kartu mengidentifikasi masalah, sedangkan evaluasi heuristik yaitu memberikan solusi",
    "opsi_d": "Pemilihan kartu mengurangi kompleksitas, sedangkan evaluasi heuristik yaitu mengidentifikasi masalah",
    "jawaban": "D",
    "rationale": "Pemilihan kartu membantu menyusun dan mengurangi kompleksitas informasi, sedangkan evaluasi heuristik digunakan untuk menemukan masalah kebergunaan."
  },
  {
    "id": 13,
    "soal": "Yang membuat sifat manipulasi langsung menjadi disukai oleh pengguna, hal tersebut karena sifat ini ....",
    "opsi_a": "mengharuskan pengguna untuk mengingat banyak perintah",
    "opsi_b": "selalu intuitif bagi semua pengguna",
    "opsi_c": "hanya melibatkan tindakan fisik yang sesuai dengan tampilan objek atau elemen UI",
    "opsi_d": "dapat memanipulasi langsung yang hanya berlaku untuk perangkat seluler",
    "jawaban": "C",
    "rationale": "Manipulasi langsung memungkinkan pengguna berinteraksi dengan objek melalui tindakan fisik yang sesuai dengan tampilan antarmuka."
  },
  {
    "id": 14,
    "soal": "Mengapa tindakan fisik merupakan bagian esensial dari manipulasi langsung, yaitu karena tindakan fisik ....",
    "opsi_a": "hanya memerlukan pemahaman objek fisik",
    "opsi_b": "merupakan langkah pertama dalam manipulasi",
    "opsi_c": "pengguna harus melakukan interaksi fisik dengan objek untuk memanipulasinya",
    "opsi_d": "hanya digunakan dalam tindakan fisik",
    "jawaban": "C",
    "rationale": "Manipulasi langsung membutuhkan interaksi fisik pengguna dengan objek yang ingin dimanipulasi."
  },
  {
    "id": 15,
    "soal": "Salah satu kerugian dari manipulasi langsung adalah ....",
    "opsi_a": "Memerlukan perancangan tampilan tidak bersyarat",
    "opsi_b": "Memerlukan program yang ringan",
    "opsi_c": "Mempunyai analogi yang jelas",
    "opsi_d": "Memerlukan tampilan grafis berkinerja tinggi",
    "jawaban": "D",
    "rationale": "Manipulasi langsung membutuhkan tampilan grafis yang baik agar objek dapat ditampilkan dan dimanipulasi secara langsung."
  },
  {
    "id": 16,
    "soal": "Ketangguhan antarmuka manipulasi langsung dapat diilustrasikan dalam contoh metafora meja kerja (desktop), yaitu dengan ....",
    "opsi_a": "menerapkan antarmuka tanpa ikon",
    "opsi_b": "menghindari sepenuhnya penggunaan berkas dan direktori",
    "opsi_c": "penggunaan komputer yang rumit",
    "opsi_d": "penggunaan berkas dan direktori secara eksklusif",
    "jawaban": "D",
    "rationale": "Metafora desktop menggunakan konsep berkas dan direktori untuk menggambarkan pengelolaan objek dalam komputer."
  },
  {
    "id": 17,
    "soal": "Operasi menunjuk pada tetikus adalah ....",
    "opsi_a": "suatu proses meng-klik tunggal diteruskan dengan suatu tindakan lain",
    "opsi_b": "operasi memegang mouse dalam keadaan diam, dan meng-klik salah satu tombol mouse kemudian melepaskannya",
    "opsi_c": "operasi mouse untuk memilih, mengubah bentuk, mengubah posisi, menggambar, menggeser dan menjatuhkan",
    "opsi_d": "proses yang dilakukan pengguna untuk menggerakkan mouse sampai kursor mouse-nya berada di atas obyek yang dimaksud",
    "jawaban": "D",
    "rationale": "Operasi menunjuk adalah menggerakkan tetikus hingga kursor berada di atas objek yang ingin dipilih."
  },
  {
    "id": 18,
    "soal": "Menu pilihan sederhana dikatakan cukup efektif untuk ....",
    "opsi_a": "pengguna ahli",
    "opsi_b": "pengguna yang akrab dengan teknologi",
    "opsi_c": "pengguna pemula, pengguna yang tidak biasa dengan teknologi atau pengguna yang membutuhkan bantuan dalam pengambilan keputusan",
    "opsi_d": "hanya untuk pengguna yang ingin menunjukkan kemampuan mereka",
    "jawaban": "C",
    "rationale": "Menu pilihan sederhana membantu pengguna pemula dan pengguna yang belum terbiasa dengan teknologi dalam menentukan pilihan."
  },
  {
    "id": 19,
    "soal": "Ketika pengguna sedang menggunakan Microsoft Word yang dijalankan pada Macintosh OS X Leopard dan pengguna mengklik menu Insert, maka pengguna akan melihat sederetan pilihan dari menu Insert tersebut, yaitu Break, Page Number, Date and Time, dan seterusnya. Pengguna dapat memilih salah satu pilihan dengan menggerakkan peranti penuding, dan sistem akan meresponsnya dengan menampilkan penyorot pada salah satu pilihan. Dengan mengklik pilihan yang disorot, maka pilihan tersebut akan diaktifkan. Dari persoalan di atas jenis menu yang digunakan adalah ....",
    "opsi_a": "Menu datar",
    "opsi_b": "Menu berstruktur pohon",
    "opsi_c": "Menu Tarik",
    "opsi_d": "Menu Mata ikan",
    "jawaban": "C",
    "rationale": "Menu tarik atau pull-down menu menampilkan daftar pilihan ketika pengguna mengklik menu tertentu."
  },
  {
    "id": 20,
    "soal": "Jika kita ingin memesan pizza secara online, maka dengan menggunakan antarmuka yang tersedia, kita akan diminta untuk memilih ukuran pizza yang akan dipesan (kecil, sedang, besar), ketebalan (tipis, normal, tebal), dan ramuan atau topping yang diinginkan. Contoh tersebut menunjukkan bagaimana menu yang disusun dapat membantu pengguna untuk mengambil keputusan setahap demi setahap, sampai kepada keputusan akhir. Menu tersebut disusun secara ....",
    "opsi_a": "serempak",
    "opsi_b": "linear",
    "opsi_c": "hierarki",
    "opsi_d": "kontekstual",
    "jawaban": "B",
    "rationale": "Menu linear menyajikan pilihan secara berurutan sehingga pengguna mengambil keputusan tahap demi tahap sampai selesai."
  },
  {
    "id": 21,
    "soal": "Apa yang disarankan dalam penulisan judul untuk menu tunggal, yaitu judul harus ....",
    "opsi_a": "mencerminkan topik umum tanpa rincian",
    "opsi_b": "mencakup semua pilihan secara terinci",
    "opsi_c": "singkat dan menjelaskan suatu situasi",
    "opsi_d": "menggunakan tata Bahasa yang bervariasi",
    "jawaban": "C",
    "rationale": "Judul menu tunggal sebaiknya singkat dan mampu menjelaskan situasi atau isi menu."
  },
  {
    "id": 22,
    "soal": "Apa manfaat utama dari memiliki pedoman dalam penulisan judul menu bagi seorang perancang menu ....",
    "opsi_a": "memastikan konsistensi dalam penulisan judul menu",
    "opsi_b": "memastikan keinginan dalam penulisan judul menu",
    "opsi_c": "memastikan penulisan judul menu dibuat rumit",
    "opsi_d": "memastikan kesulitan dalam penulisan judul menu",
    "jawaban": "A",
    "rationale": "Pedoman penulisan judul menu membantu menjaga konsistensi dalam perancangan antarmuka."
  },
  {
    "id": 23,
    "soal": "C:\\>DIR merupakan contoh perintah DOS yang digunakan untuk ....",
    "opsi_a": "Menampilkan nama-nama berkas yang tersimpan di dalam harddisk yang diberi identitas sebagai harddisk C",
    "opsi_b": "Menampilkan semua berkas yang berpengennal .BAT pada semua direktori yang ada pada harddisk C",
    "opsi_c": "Membuat salinan semua berkas berpengennal .DOC dari harddisk C ke disket pada pemutar A dan ditempatkan dalam direktori NASKAH",
    "opsi_d": "Menghapus direktori SOAL yang berada dalam direktori NASKAH di dalam harddisk",
    "jawaban": "A",
    "rationale": "Perintah DIR digunakan untuk menampilkan daftar nama berkas dan direktori."
  },
  {
    "id": 24,
    "soal": "Perbedaan mendasar dari perintah tunggal pada DOS dan UNIX adalah ....",
    "opsi_a": "DOS lebih lengkap",
    "opsi_b": "DOS lebih alamiah",
    "opsi_c": "UNIX tidak alamiah",
    "opsi_d": "UNIX lebih mudah diingat",
    "jawaban": "B",
    "rationale": "Pilihan yang sesuai dengan kunci jawaban adalah DOS lebih alamiah."
  },
  {
    "id": 25,
    "soal": "Aspek kualitas dari antarmuka pengisian borang adalah ....",
    "opsi_a": "penggunaan web base yang handal dan cepat dalam mengakses data",
    "opsi_b": "mencerminkan struktur data masukan yang diperlukan oleh sistem",
    "opsi_c": "proporsional ukuran form borang dengan layar",
    "opsi_d": "jenis dan warna tampilan aplikasi yang digunakan",
    "jawaban": "B",
    "rationale": "Antarmuka pengisian borang harus mencerminkan struktur data masukan yang dibutuhkan sistem."
  },
  {
    "id": 26,
    "soal": "Penggunaan tombol Backspace biasanya digunakan dalam aspek ....",
    "opsi_a": "navigasi",
    "opsi_b": "pembetulan kesalahan",
    "opsi_c": "bantuan",
    "opsi_d": "penyelesaian",
    "jawaban": "B",
    "rationale": "Tombol Backspace digunakan untuk menghapus karakter sebelumnya sehingga termasuk aspek pembetulan kesalahan."
  },
  {
    "id": 27,
    "soal": "Mengapa ketersediaan berbagai peranti perancangan tampilan dapat menjadi keuntungan dalam pengisian borang berbasis dialog ....",
    "opsi_a": "Karena pengguna dapat memilih peranti yang sesuai dengan preferensi mereka",
    "opsi_b": "Karena peranti perancangan tampilan hanya membingungkan pengguna",
    "opsi_c": "Tidak memiliki pengaruh terhadap pengisian borang",
    "opsi_d": "Karena pengisian borang tidak memerlukan tampilan",
    "jawaban": "A",
    "rationale": "Berbagai peranti perancangan tampilan memberikan kebebasan kepada pengguna untuk memilih sesuai preferensi mereka."
  },
  {
    "id": 28,
    "soal": "Pendekatan perancangan-oleh-pengguna adalah ....",
    "opsi_a": "pendekatan yang dimana pengguna sendirilah yang merancang wajah antarmuka yang diinginkan",
    "opsi_b": "pendekatan yang dimana pengguna tidak diartikan harus ikut memikirkan bagaimana implementasinya, tetapi pengguna diajak untuk berpendapat ketika perancangan antarmuka sedang menggambar wajah antarmuka yang mereka idamkan",
    "opsi_c": "pengguna menyampaikan keinginannya, sementara perancang menggambar keinginan pengguna tersebut",
    "opsi_d": "perancang dan pengguna duduk bersama-sama untuk merancang wajah antarmuka yang diinginkan pengguna",
    "jawaban": "B",
    "rationale": "Pendekatan ini melibatkan pengguna untuk memberikan pendapat mengenai rancangan antarmuka tanpa harus memikirkan implementasinya."
  },
  {
    "id": 29,
    "soal": "Apakah hal yang harus dilakukan setelah semua aspek antarmuka pengguna telah dipertimbangkan dalam perancangan sistem?",
    "opsi_a": "Memeriksa konsistensi antarmuka",
    "opsi_b": "Menentukan tampilan grafis yang menarik",
    "opsi_c": "Menentukan struktur data yang sesuai",
    "opsi_d": "Mengimplementasikan fitur-fitur tambahan",
    "jawaban": "A",
    "rationale": "Setelah aspek antarmuka dipertimbangkan, konsistensi antarmuka perlu diperiksa."
  },
  {
    "id": 30,
    "soal": "Salah satu faktor yang harus dipertimbangkan saat perancangan tampilan untuk antarmuka berbasis teks adalah ....",
    "opsi_a": "Dokumentasi",
    "opsi_b": "Komputerisasi",
    "opsi_c": "Konsekuensi",
    "opsi_d": "Konsistensi",
    "jawaban": "D",
    "rationale": "Konsistensi merupakan faktor penting agar tampilan antarmuka berbasis teks mudah dipahami dan digunakan."
  },
  {
    "id": 31,
    "soal": "Apa yang dimaksud dengan urutan visual dan fokus pengguna dalam desain antarmuka grafis?",
    "opsi_a": "Penggunaan rangsangan visual yang berlebihan",
    "opsi_b": "Penggunaan warna yang mencolok",
    "opsi_c": "Penggunaan animasi yang rumit",
    "opsi_d": "Penggunaan warna tertentu untuk obyek-obyek tertentu",
    "jawaban": "D",
    "rationale": "Penggunaan warna tertentu membantu mengarahkan perhatian pengguna pada objek tertentu."
  },
  {
    "id": 32,
    "soal": "Bagian Lembar Kerja Tampilan (LKT) yang menjelaskan kapan tampilan yang dimaksud akan muncul, dan kapan tampilan itu berubah menjadi tampilan lain, merupakan bagian LKT ....",
    "opsi_a": "Tampilan",
    "opsi_b": "Keterangan",
    "opsi_c": "Navigator",
    "opsi_d": "Nomor lembar kerja",
    "jawaban": "B",
    "rationale": "Bagian keterangan menjelaskan kondisi dan waktu kemunculan serta perubahan tampilan."
  },
  {
    "id": 33,
    "soal": "Dalam jaring semantik transisi diberi notasi ....",
    "opsi_a": "Titik",
    "opsi_b": "Anak panah",
    "opsi_c": "Tulisan",
    "opsi_d": "Kotak",
    "jawaban": "B",
    "rationale": "Transisi dalam jaring semantik digambarkan menggunakan anak panah."
  },
  {
    "id": 34,
    "soal": "Peranti penuding dan pengambil adalah peranti ....",
    "opsi_a": "Masukan standar yang dijumpai pada semua komputer",
    "opsi_b": "Interaktif yang digunakan untuk menunjuk atau menempatkan kursor pada suatu posisi dalam layar tampilan",
    "opsi_c": "Yang dipastikan selalu ada pada sebuah sistem komputer dengan inilah pengguna dapat melihat apa yang diketikkan",
    "opsi_d": "Yang lebih dikenal dengan sebutan papan ketik",
    "jawaban": "B",
    "rationale": "Peranti penuding digunakan untuk menunjuk objek dan mengatur posisi kursor pada layar."
  },
  {
    "id": 35,
    "soal": "Seorang penulis naskah ingin meningkatkan produktivitas mengetiknya dan mempertimbangkan untuk mengganti tata letak papan ketiknya. Penulis menginginkan tata letak yang dapat mengurangi kelelahan jari dan meningkatkan kecepatan mengetik. Manakah tata letak papan ketik berikut ini yang paling mungkin memenuhi kebutuhan penulis?",
    "opsi_a": "QWERTY",
    "opsi_b": "Klockenberg",
    "opsi_c": "Dvorak",
    "opsi_d": "Palantype",
    "jawaban": "C",
    "rationale": "Dvorak dirancang untuk meningkatkan efisiensi mengetik dan mengurangi gerakan jari."
  },
  {
    "id": 36,
    "soal": "Seseorang sedang menggunakan peranti yang memiliki keuntungan dalam pemakaiannya yaitu bahwa apapun yang muncul pada layar tampilan tidak akan rusak ketika seseorang tersebut menggerakkannya, selain itu harganya juga tidak mahal. Dan biasanya peranti tersebut umum digunakan pada program-program permainan. Peranti tersebut adalah ....",
    "opsi_a": "Joystick",
    "opsi_b": "Light pen",
    "opsi_c": "Digitizing tablet",
    "opsi_d": "Mouse",
    "jawaban": "A",
    "rationale": "Joystick merupakan peranti penuding yang umum digunakan dalam program permainan."
  },
  {
    "id": 37,
    "soal": "Stasiun kerja adalah ....",
    "opsi_a": "Berbagai pustaka tentang faktor manusia, teknik industri, maupun ergonomik yang biasanya penuh dengan informasi kuantitatif",
    "opsi_b": "Sistem komputer yang digunakan oleh seseorang termasuk mebel (furniture) yang dia gunakan",
    "opsi_c": "Isu-isu mengenai jangkauan, kenyamanan penglihatan, dan tinggi meja yang sangat penting untuk diperhatikan",
    "opsi_d": "Tempat pengguna komputer melakukan aktivitas mempunyai pengaruh yang kuat dalam interaksi manusia dan komputer",
    "jawaban": "B",
    "rationale": "Stasiun kerja mencakup sistem komputer beserta perabot yang digunakan oleh seseorang."
  },
  {
    "id": 38,
    "soal": "Mengapa penting bagi ruang kerja komputer untuk memperhatikan faktor pencahayaan?",
    "opsi_a": "Agar pengguna dapat menyimpan obyek di tempat lain",
    "opsi_b": "Agar pengguna menghindari pekerjaan dengan obyek kerja",
    "opsi_c": "Agar pengguna dapat membawa obyek kerja seperti buku tulis dan PDA ke ruang kerja",
    "opsi_d": "Agar pengguna dapat menggunakan komputer dengan nyaman tanpa gangguan cahaya yang berlebihan",
    "jawaban": "D",
    "rationale": "Pencahayaan yang tepat membantu pengguna bekerja dengan nyaman dan menghindari gangguan cahaya berlebihan."
  },
  {
    "id": 39,
    "soal": "Hal yang berhubungan erat dengan beban pada leher, punggung, dan bahu adalah ....",
    "opsi_a": "Meja kerja yang stabil",
    "opsi_b": "Sudut melihat",
    "opsi_c": "Tumpuan punggung dan pinggang",
    "opsi_d": "Papan ketik",
    "jawaban": "B",
    "rationale": "Sudut melihat berkaitan dengan posisi kepala dan leher saat menggunakan komputer."
  },
  {
    "id": 40,
    "soal": "Prinsip dasar suatu sistem komputer adalah ....",
    "opsi_a": "Input dan proses",
    "opsi_b": "Proses dan output",
    "opsi_c": "Input dan output",
    "opsi_d": "Input, proses, output",
    "jawaban": "D",
    "rationale": "Sistem komputer memiliki tiga tahapan dasar, yaitu input, proses, dan output."
  },
  {
    "id": 41,
    "question": "Ketika Anda menggunakan paket aplikasi Microsoft Office misal Ms Word, Ms Excel, dan Ms PowerPoint, antarmuka ke-3 aplikasi tersebut dapat dengan mudah dikenal oleh user dengan cepat, karena ....",
    "opsi_a": "Konsistensi dalam tampilan",
    "opsi_b": "Memiliki fitur yang menarik",
    "opsi_c": "Konsistensi dalam kecepatan",
    "opsi_d": "Memiliki fitur yang cepat",
    "jawaban": "A",
    "pembahasan": "Konsistensi dalam tampilan membuat pengguna lebih mudah mengenali dan menggunakan aplikasi karena susunan menu, ikon, dan elemen antarmukanya memiliki kesamaan."
  },
  {
    "id": 42,
    "question": "Untuk dapat memahami aspek yang berhubungan dengan perangkat keras komputer, perancang dapat mempelajari ilmu ....",
    "opsi_a": "Ergonomi",
    "opsi_b": "Linguistik",
    "opsi_c": "Antropologi",
    "opsi_d": "Teknik Elektronika",
    "jawaban": "D",
    "pembahasan": "Teknik Elektronika mempelajari komponen dan rangkaian elektronik yang menjadi bagian penting dari perangkat keras komputer."
  },
  {
    "id": 43,
    "question": "Perangkat lunak yang mempunyai antarmuka yang bagus, mudah dioperasikan, mudah dipelajari serta pengguna merasa senang saat menggunakan perangkat lunak tersebut merupakan sebuah kriteria perangkat lunak yang ....",
    "opsi_a": "Aman bagi pengguna",
    "opsi_b": "Ramah dengan pengguna",
    "opsi_c": "Bagus bagi pengguna",
    "opsi_d": "Repot dengan pengguna",
    "jawaban": "B",
    "pembahasan": "Ramah dengan pengguna atau user-friendly berarti perangkat lunak mudah dipelajari, mudah digunakan, dan memberikan kenyamanan kepada pengguna."
  },
  {
    "id": 44,
    "question": "Di bawah ini termasuk komponen-komponen sebagai sarana untuk berkomunikasi dengan dunia nyata, kecuali ....",
    "opsi_a": "Pengolah pusat",
    "opsi_b": "Pengolahan rutin",
    "opsi_c": "Pengingat asosiatif",
    "opsi_d": "Pengontrol peranti",
    "jawaban": "B",
    "pembahasan": "Pengolahan rutin bukan merupakan komponen utama sarana komunikasi dengan dunia nyata. Komponen tersebut berkaitan dengan fungsi pengolahan sistem komputer."
  },
  {
    "id": 45,
    "question": "Mengapa model sistem pengolahan pada manusia dan komputer berguna dalam memahami interaksi manusia dengan komputer, karena model ini ....",
    "opsi_a": "Menjelaskan bagaimana manusia berkomunikasi dengan lingkungan sekitarnya",
    "opsi_b": "Mencakup semua aspek sistem komputer",
    "opsi_c": "Memperlihatkan perbedaan antara sistem pengolahan manusia dan komputer",
    "opsi_d": "Tidak memiliki aplikasi praktis dalam dunia nyata",
    "jawaban": "C",
    "pembahasan": "Model sistem pengolahan manusia dan komputer membantu memahami perbedaan cara manusia dan komputer menerima, mengolah, menyimpan, serta menghasilkan informasi."
  },
  {
    "id": 46,
    "question": "Hubungan antara cahaya yang dipancarkan oleh suatu obyek dan cahaya dari latar belakang obyek tersebut disebut dengan ....",
    "opsi_a": "Kontras",
    "opsi_b": "Luminansi",
    "opsi_c": "Medan penglihatan",
    "opsi_d": "Sudut dan ketajaman penglihatan",
    "jawaban": "A",
    "pembahasan": "Kontras adalah perbedaan tingkat kecerahan antara objek dan latar belakangnya sehingga objek dapat terlihat dan dibedakan dengan jelas."
  },
  {
    "id": 47,
    "question": "Bagaimana lingkungan sosial mempengaruhi penggunaan komputer?",
    "opsi_a": "Tidak ada pengaruh lingkungan sosial terhadap penggunaan komputer",
    "opsi_b": "Lingkungan sosial hanya mempengaruhi aktivitas di luar komputer",
    "opsi_c": "Lingkungan sosial dapat mempengaruhi cara manusia menggunakan komputer",
    "opsi_d": "Lingkungan sosial hanya mempengaruhi aspek keamanan komputer",
    "jawaban": "C",
    "pembahasan": "Lingkungan sosial dapat mempengaruhi kebiasaan, kebutuhan, dan cara seseorang menggunakan komputer melalui pengaruh orang-orang di sekitarnya."
  },
  {
    "id": 48,
    "question": "Apa langkah pertama yang harus kita ambil saat merancang siklus tindakan eksekusi/evaluasi?",
    "opsi_a": "Melakukan evaluasi awal",
    "opsi_b": "Mengidentifikasi masalah atau kebutuhan",
    "opsi_c": "Mengevaluasi hasil akhir",
    "opsi_d": "Menyusun laporan akhir",
    "jawaban": "B",
    "pembahasan": "Langkah pertama adalah mengidentifikasi masalah atau kebutuhan agar proses perancangan memiliki tujuan yang jelas."
  },
  {
    "id": 49,
    "question": "Komponen apa yang digunakan dalam kerangka kerja interaksi untuk menunjukkan bahasa keluaran yang digunakan oleh sistem?",
    "opsi_a": "Keluaran (K)",
    "opsi_b": "Masukan (M)",
    "opsi_c": "Pengguna (P)",
    "opsi_d": "Sistem (S)",
    "jawaban": "A",
    "pembahasan": "Keluaran (K) merupakan bagian yang menunjukkan informasi atau hasil yang disampaikan sistem kepada pengguna."
  },
  {
    "id": 50,
    "question": "Model mental memiliki karakteristik ....",
    "opsi_a": "Stabil",
    "opsi_b": "Ilmiah",
    "opsi_c": "Tidak lengkap",
    "opsi_d": "Konsisten",
    "jawaban": "C",
    "pembahasan": "Model mental biasanya tidak lengkap karena pengguna hanya memahami sebagian cara kerja suatu sistem berdasarkan pengalaman dan pengetahuannya."
  },
  {
    "id": 51,
    "question": "Terdapat tiga paradigma yang digunakan dalam perancangan suatu antarmuka, salah satunya adalah paradigma idiomatik. Paradigma tersebut adalah ....",
    "opsi_a": "Paradigma yang didasarkan pada pemahaman tentang cara bekerjanya suatu benda",
    "opsi_b": "Paradigma yang didasarkan pada intuisi tentang cara bekerjanya suatu benda",
    "opsi_c": "Paradigma yang didasarkan pada pembelajaran tentang cara bekerjanya suatu benda",
    "opsi_d": "Paradigma yang bergantung kepada hubungan intuitif yang dibuat pengguna pada saat mereka melihat simbol visual dari suatu komponen antarmuka",
    "jawaban": "C",
    "pembahasan": "Paradigma idiomatik berkaitan dengan penggunaan kebiasaan atau pola interaksi yang dipelajari pengguna sehingga mereka dapat memahami cara menggunakan suatu antarmuka."
  },
  {
    "id": 52,
    "question": "Kesalahan perancangan sistem didasarkan pada anggapan bahwa perilaku seseorang mewakili suatu kelompok di mana dia berada merupakan contoh dari kesalahan ....",
    "opsi_a": "Perancangan awal",
    "opsi_b": "Penundaan evaluasi",
    "opsi_c": "Berdasarkan keinginan atasan",
    "opsi_d": "Eksperimen yang tidak dapat dianalisis",
    "jawaban": "C",
    "pembahasan": "Menganggap perilaku satu orang sebagai gambaran seluruh kelompok merupakan kesalahan dalam menentukan dasar perancangan. Pilihan C merupakan dugaan yang perlu dicocokkan kembali dengan materi sumber."
  },
  {
    "id": 53,
    "question": "Selain fasilitas kunci-cepat, salah satu aturan kepuasan berinteraksi adalah ....",
    "opsi_a": "Pencegahan kesalahan dan penanganan kesalahan",
    "opsi_b": "Pengetahuan tindakan yang mudah",
    "opsi_c": "Instruksi",
    "opsi_d": "Status sistem",
    "jawaban": "A",
    "pembahasan": "Pencegahan dan penanganan kesalahan membantu pengguna menghindari kesalahan serta memperbaikinya ketika terjadi sehingga interaksi menjadi lebih nyaman."
  },
  {
    "id": 54,
    "question": "Apa yang termasuk dalam kriteria kesalahan dan keamanan dalam menilai kebergunaan suatu sistem?",
    "opsi_a": "Kesalahan dalam perancangan grafis",
    "opsi_b": "Kesalahan komputer dan keamanan data",
    "opsi_c": "Kesalahan dalam tata letak antarmuka pengguna",
    "opsi_d": "Kesalahan pengguna dalam menggunakan sistem",
    "jawaban": "D",
    "pembahasan": "Kriteria kesalahan dan keamanan memperhatikan kesalahan yang dilakukan pengguna ketika menggunakan sistem serta bagaimana sistem mencegah dan menangani kesalahan tersebut."
  },
  {
    "id": 55,
    "question": "Salah satu cara suatu tutorial online membantu pengguna dalam memahami sistem yang lebih kompleks, yaitu dengan memberikan ....",
    "opsi_a": "Bantuan langsung saat diperlukan",
    "opsi_b": "Perangkat keras tambahan secara grafis",
    "opsi_c": "Koneksi internet yang lebih cepat",
    "opsi_d": "Diskon besar-besaran",
    "jawaban": "A",
    "pembahasan": "Tutorial online dapat memberikan bantuan langsung ketika pengguna mengalami kesulitan sehingga pengguna lebih mudah memahami sistem yang kompleks."
  },
  {
    "id": 56,
    "question": "Siapa yang dapat melakukan uji kebergunaan?",
    "opsi_a": "Hanya perancang/pengembang sistem",
    "opsi_b": "Hanya ahli AMK (Analisis Multi Kriteria)",
    "opsi_c": "Hanya wakil pengguna akhir",
    "opsi_d": "Semua jawaban benar",
    "jawaban": "D",
    "pembahasan": "Uji kebergunaan dapat melibatkan perancang atau pengembang sistem, ahli yang relevan, dan wakil pengguna akhir untuk memperoleh penilaian dari berbagai sudut pandang."
  },
];

let currentQuestionIndex = 0;
let correctCount = 0;
let userAnswers = {};
let answeredQuestions = {};

const totalQuestions = dataSoal.length;
const quizContainer = document.getElementById("quiz-container");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const questionImage = document.getElementById("question-image");
const optionsArea = document.getElementById("options-area");
const nextBtn = document.getElementById("next-btn");
const feedbackArea = document.getElementById("feedback-area");
const scoreDisplay = document.getElementById("correct-count");

document.getElementById("jumlah-soal").textContent = totalQuestions;

function loadQuestion(index) {
    if (index >= totalQuestions) {
        showFinalResult();
        return;
    }

    currentQuestionIndex = index;
    feedbackArea.style.display = "none";
    feedbackArea.innerHTML = "";

    const question = dataSoal[index];

    questionNumber.textContent = `Soal ${index + 1} dari ${totalQuestions}`;
    questionText.innerHTML = question.soal;

    if (question.gambar) {
        questionImage.src = question.gambar;
        questionImage.style.display = "block";
    } else {
        questionImage.style.display = "none";
    }

    const options = [
        { label: "A", data: question.opsi_a },
        { label: "B", data: question.opsi_b },
        { label: "C", data: question.opsi_c },
        { label: "D", data: question.opsi_d }
    ];

    let optionsHtml = "";

    options.forEach(opt => {
        const isChecked = userAnswers[question.id] === opt.label ? "checked" : "";
        const isDisabled = answeredQuestions[question.id] ? "disabled" : "";

        let optionContent = "";

        if (typeof opt.data === "object") {
            optionContent = `
                <strong>${opt.label}.</strong> ${opt.data.teks}<br>
                <img src="${opt.data.gambar}" class="option-image">
            `;
        } else {
            optionContent = `<strong>${opt.label}.</strong> ${opt.data}`;
        }

        optionsHtml += `
            <input type="radio" 
                id="q${question.id}_${opt.label}" 
                name="q${question.id}" 
                value="${opt.label}" 
                ${isChecked} 
                ${isDisabled}
                onclick="handleAnswer(${question.id}, '${opt.label}')">

            <label for="q${question.id}_${opt.label}" 
                class="option-label" 
                id="label_q${question.id}_${opt.label}">
                ${optionContent}
            </label>
        `;
    });

    optionsArea.innerHTML = optionsHtml;
    nextBtn.disabled = !answeredQuestions[question.id];

    if (answeredQuestions[question.id]) {
        showFeedbackAndHighlight(question, userAnswers[question.id]);
    }
}

function handleAnswer(questionId, selectedOption) {
    if (answeredQuestions[questionId]) return;

    userAnswers[questionId] = selectedOption;
    answeredQuestions[questionId] = true;

    const question = dataSoal.find(q => q.id === questionId);

    if (selectedOption === question.jawaban) {
        correctCount++;
    }

    scoreDisplay.textContent = correctCount;

    showFeedbackAndHighlight(question, selectedOption);

    document.getElementsByName(`q${questionId}`).forEach(radio => {
        radio.disabled = true;
    });

    nextBtn.disabled = false;
}

function showFeedbackAndHighlight(question, selectedOption) {
    const isCorrect = selectedOption === question.jawaban;

    feedbackArea.style.display = "block";
    feedbackArea.className = isCorrect 
        ? "feedback-correct" 
        : "feedback-incorrect";

    feedbackArea.innerHTML = `
        <h3>${isCorrect ? "Selamat, Jawaban Anda Benar!" : "Maaf, Jawaban Anda Salah."}</h3>
        <p>Jawaban yang benar adalah <strong>${question.jawaban}</strong>.</p>
        <h4>Pembahasan:</h4>
        <p>${question.rationale}</p>
    `;

    document.getElementsByName(`q${question.id}`).forEach(radio => {
        const label = document.getElementById(`label_q${question.id}_${radio.value}`);
        label.classList.add("option-answered");
    });

    const correctLabel = document.getElementById(`label_q${question.id}_${question.jawaban}`);
    correctLabel.classList.add("correct-option");

    if (!isCorrect) {
        const wrongLabel = document.getElementById(`label_q${question.id}_${selectedOption}`);
        wrongLabel.classList.add("incorrect-option");
    }
}

function nextQuestion() {
    loadQuestion(currentQuestionIndex + 1);
}

function showFinalResult() {
    quizContainer.style.display = "none";

    const resultArea = document.getElementById("final-result-area");
    resultArea.style.display = "block";

    document.getElementById("total-questions").textContent = totalQuestions;
    document.getElementById("final-correct-answers").textContent = correctCount;
    document.getElementById("final-score").textContent = correctCount;
}

window.onload = function() {
    if (totalQuestions > 0) {
        loadQuestion(currentQuestionIndex);
    }
};