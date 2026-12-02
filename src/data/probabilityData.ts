import {
  ConceptNode,
  HotsCase,
  MaterialExample,
  QuizQuestion,
  SectionMeta,
} from '../types/learning';

export const SECTIONS: SectionMeta[] = [
  {
    id: 'sampul',
    number: '01',
    label: 'Halaman Sampul',
    shortLabel: 'Sampul',
    description: 'Identitas modul & SMAN 1 Balai Riam',
    blockClass:
      'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-600/20',
    activeRingClass: 'ring-2 ring-indigo-300 ring-offset-2 ring-offset-white',
    badgeTextClass: 'text-indigo-700',
  },
  {
    id: 'pendahuluan',
    number: '02',
    label: 'Pendahuluan',
    shortLabel: 'Pendahuluan',
    description: 'Tujuan pembelajaran & apersepsi kontekstual',
    blockClass:
      'bg-sky-600 hover:bg-sky-700 text-white shadow-sky-600/20',
    activeRingClass: 'ring-2 ring-sky-300 ring-offset-2 ring-offset-white',
    badgeTextClass: 'text-sky-700',
  },
  {
    id: 'materi',
    number: '03',
    label: 'Uraian Materi',
    shortLabel: 'Materi',
    description: 'Peta konsep, ringkasan & contoh soal',
    blockClass:
      'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20',
    activeRingClass: 'ring-2 ring-emerald-300 ring-offset-2 ring-offset-white',
    badgeTextClass: 'text-emerald-700',
  },
  {
    id: 'simulasi',
    number: '04',
    label: 'Pendalaman Materi',
    shortLabel: 'Simulasi',
    description: 'Laboratorium peluang & diagram interaktif',
    blockClass:
      'bg-amber-600 hover:bg-amber-700 text-white shadow-amber-600/20',
    activeRingClass: 'ring-2 ring-amber-300 ring-offset-2 ring-offset-white',
    badgeTextClass: 'text-amber-700',
  },
  {
    id: 'latihan',
    number: '05',
    label: 'Latihan Soal',
    shortLabel: 'Latihan',
    description: 'Kuis interaktif berbasis kasus nyata',
    blockClass:
      'bg-rose-600 hover:bg-rose-700 text-white shadow-rose-600/20',
    activeRingClass: 'ring-2 ring-rose-300 ring-offset-2 ring-offset-white',
    badgeTextClass: 'text-rose-700',
  },
  {
    id: 'hots',
    number: '06',
    label: 'Studi Kasus / HOTS',
    shortLabel: 'HOTS',
    description: 'Analisis pemecahan masalah tingkat tinggi',
    blockClass:
      'bg-violet-600 hover:bg-violet-700 text-white shadow-violet-600/20',
    activeRingClass: 'ring-2 ring-violet-300 ring-offset-2 ring-offset-white',
    badgeTextClass: 'text-violet-700',
  },
  {
    id: 'refleksi',
    number: '07',
    label: 'Refleksi Belajar',
    shortLabel: 'Refleksi',
    description: 'Evaluasi pemahaman & jurnal siswa',
    blockClass:
      'bg-teal-600 hover:bg-teal-700 text-white shadow-teal-600/20',
    activeRingClass: 'ring-2 ring-teal-300 ring-offset-2 ring-offset-white',
    badgeTextClass: 'text-teal-700',
  },
  {
    id: 'penutup',
    number: '08',
    label: 'Penutup',
    shortLabel: 'Penutup',
    description: 'Referensi & identitas pengembang',
    blockClass:
      'bg-slate-800 hover:bg-slate-900 text-white shadow-slate-800/20',
    activeRingClass: 'ring-2 ring-slate-400 ring-offset-2 ring-offset-white',
    badgeTextClass: 'text-slate-700',
  },
];

export const LEARNING_OBJECTIVES = [
  {
    code: 'TP 1',
    title: 'Menentukan Ruang Sampel & Titik Sampel',
    description:
      'Peserta didik mampu mengidentifikasi seluruh kemungkinan hasil dari suatu percobaan acak menggunakan tabel, diagram pohon, maupun kaidah pencacahan.',
  },
  {
    code: 'TP 2',
    title: 'Menghitung Peluang Kejadian & Komplemen',
    description:
      'Peserta didik mampu menentukan nilai peluang kejadian tunggal, komplemen kejadian, serta frekuensi harapan dalam situasi nyata dengan tepat.',
  },
  {
    code: 'TP 3',
    title: 'Menganalisis Peluang Kejadian Majemuk',
    description:
      'Peserta didik mampu membedakan dan menghitung peluang kejadian saling lepas, tidak saling lepas, saling bebas, dan peluang bersyarat.',
  },
  {
    code: 'TP 4',
    title: 'Menyelesaikan Masalah Kontekstual & HOTS',
    description:
      'Peserta didik mampu memodelkan persoalan kehidupan sehari-hari (prakiraan cuaca, seleksi tim, keamanan digital) menjadi model peluang yang akurat.',
  },
];

export const CONCEPT_NODES: ConceptNode[] = [
  {
    id: 'ruang-sampel',
    title: 'Ruang Sampel (S) & Titik Sampel',
    formula: 'S = {ω₁, ω₂, ..., ωₙ},  n(S) = banyaknya titik sampel',
    summary:
      'Ruang sampel adalah himpunan dari semua hasil yang mungkin terjadi pada suatu percobaan acak, sedangkan setiap anggota himpunannya disebut titik sampel.',
    details: [
      'Percobaan 1 koin: S = {A, G}, n(S) = 2.',
      'Percobaan 2 koin: S = {AA, AG, GA, GG}, n(S) = 2² = 4.',
      'Percobaan 2 dadu: n(S) = 6 × 6 = 36 pasangan terurut (x, y).',
      'Jika percobaan berupa pemilihan objek tanpa memperhatikan urutan, n(S) dihitung dengan Kombinasi C(n, r).',
    ],
    exampleMini: 'Pada pelemparan 1 koin dan 1 dadu bersama, n(S) = 2 × 6 = 12 titik sampel.',
    colorClass: 'bg-sky-600 text-white',
  },
  {
    id: 'peluang-kejadian',
    title: 'Peluang Kejadian Tunggal P(A)',
    formula: 'P(A) = [[n(A)|n(S)]],   dengan  0 ≤ P(A) ≤ 1',
    summary:
      'Peluang suatu kejadian A merupakan rasio antara banyaknya hasil yang mendukung kejadian A dengan total banyaknya anggota ruang sampel S.',
    details: [
      'P(A) = 0 berarti kejadian mustahil terjadi (contoh: muncul mata dadu 7 pada dadu biasa).',
      'P(A) = 1 berarti kejadian pasti terjadi (contoh: muncul mata dadu ≤ 6).',
      'Semakin banyak percobaan dilakukan, Frekuensi Relatif [[f|N]] akan mendekati Peluang Teoretis P(A).',
    ],
    exampleMini: 'Peluang muncul mata dadu prima {2, 3, 5} pada 1 dadu = [[3|6]] = [[1|2]].',
    colorClass: 'bg-emerald-600 text-white',
  },
  {
    id: 'komplemen-fh',
    title: 'Komplemen & Frekuensi Harapan',
    formula: 'P(Aᶜ) = 1 − P(A)    |    Fh(A) = P(A) × N',
    summary:
      'Komplemen kejadian A (ditulis Aᶜ) adalah kejadian selain A. Frekuensi harapan adalah perkiraan banyaknya kejadian A yang muncul dalam N kali percobaan.',
    details: [
      'Sangat berguna untuk menghitung peluang "minimal satu berhasil" dengan cara 1 − P(semua gagal).',
      'Total peluang sebuah kejadian dan komplemennya selalu bernilai 1: P(A) + P(Aᶜ) = 1.',
      'Frekuensi harapan selalu disesuaikan ke satuan bilangan cacah terdekat jika menyangkut jumlah benda atau orang.',
    ],
    exampleMini: 'Jika peluang hujan 0,25, maka peluang tidak hujan adalah 1 − 0,25 = 0,75.',
    colorClass: 'bg-amber-600 text-white',
  },
  {
    id: 'kejadian-gabungan',
    title: 'Saling Lepas & Tidak Saling Lepas',
    formula: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)',
    summary:
      'Mengukur peluang terjadinya kejadian A atau kejadian B. Jika A dan B tidak memiliki irisan (A ∩ B = ∅), keduanya disebut saling lepas.',
    details: [
      'Saling Lepas (Mutually Exclusive): P(A ∩ B) = 0, sehingga P(A ∪ B) = P(A) + P(B).',
      'Tidak Saling Lepas: Ada anggota yang termasuk di A sekaligus di B, sehingga irisannya harus dikurangkan sekali agar tidak terhitung ganda.',
    ],
    exampleMini: 'Mengambil kartu As atau kartu Hati dari 52 kartu: [[4|52]] + [[13|52]] − [[1|52]] = [[16|52]].',
    colorClass: 'bg-rose-600 text-white',
  },
  {
    id: 'bebas-bersyarat',
    title: 'Saling Bebas & Peluang Bersyarat',
    formula: 'Bebas: P(A ∩ B) = P(A) × P(B)   |   Bersyarat: P(B|A) = [[P(A ∩ B)|P(A)]]',
    summary:
      'Dua kejadian saling bebas apabila terjadinya A tidak memengaruhi peluang terjadinya B. Sebaliknya, pada peluang bersyarat (misal pengambilan tanpa pengembalian), kejadian pertama mengubah ruang sampel kejadian kedua.',
    details: [
      'Pengambilan dengan pengembalian → Kejadian Saling Bebas.',
      'Pengambilan tanpa pengembalian → Kejadian Bersyarat (n(S) berkurang 1 setelah pengambilan pertama).',
      'Aturan perkalian umum: P(A ∩ B) = P(A) × P(B|A).',
    ],
    exampleMini: 'Peluang dua bola merah berturut-turut tanpa pengembalian dari 3 Merah & 2 Biru = [[3|5]] × [[2|4]] = [[3|10]].',
    colorClass: 'bg-violet-600 text-white',
  },
];

export const MATERIAL_EXAMPLES: MaterialExample[] = [
  {
    id: 'ex-1',
    topicId: 'ruang-sampel',
    title: 'Contoh 1 — Ruang Sampel & Pelemparan Dua Dadu',
    problem:
      'Dalam sebuah permainan papan di kelas XII, dua buah dadu berwarna merah dan putih dilambungkan bersamaan satu kali. Tentukan banyaknya titik sampel dan peluang munculnya dua mata dadu yang berjumlah 8!',
    steps: [
      'Langkah 1: Tentukan banyaknya anggota ruang sampel n(S). Karena ada 2 dadu masing-masing 6 sisi, maka n(S) = 6 × 6 = 36.',
      'Langkah 2: Daftarkan anggota kejadian A (jumlah mata dadu = 8): A = {(2,6), (3,5), (4,4), (5,3), (6,2)}. Jadi n(A) = 5.',
      'Langkah 3: Hitung peluang P(A) = [[n(A)|n(S)]] = [[5|36]].',
    ],
    answer: 'P(A) = [[5|36]]',
  },
  {
    id: 'ex-2',
    topicId: 'peluang-kejadian',
    title: 'Contoh 2 — Peluang dengan Kombinasi (Delegasi Sekolah)',
    problem:
      'SMAN 1 Balai Riam akan memilih 3 siswa secara acak dari 5 siswa kelas XII IPA dan 4 siswa kelas XII IPS untuk menjadi panitia seminar karier. Berapakah peluang terpilihnya tepat 2 siswa XII IPA dan 1 siswa XII IPS?',
    steps: [
      'Langkah 1: Total calon ada 5 + 4 = 9 siswa. Banyak cara memilih 3 siswa tanpa urutan adalah n(S) = C(9, 3) = [[9 × 8 × 7|3 × 2 × 1]] = 84.',
      'Langkah 2: Banyak cara memilih 2 dari 5 IPA dan 1 dari 4 IPS adalah n(A) = C(5, 2) × C(4, 1) = 10 × 4 = 40.',
      'Langkah 3: Hitung peluang P(A) = [[40|84]] = [[10|21]].',
    ],
    answer: 'P(A) = [[10|21]]',
  },
  {
    id: 'ex-3',
    topicId: 'kejadian-gabungan',
    title: 'Contoh 3 — Kejadian Tidak Saling Lepas',
    problem:
      'Dari 30 siswa kelas XII-A, terdapat 18 siswa menyukai Matematika, 15 siswa menyukai Fisika, dan 7 siswa menyukai keduanya. Jika dipanggil satu siswa secara acak, tentukan peluang siswa tersebut menyukai Matematika atau Fisika!',
    steps: [
      'Langkah 1: Identifikasi masing-masing peluang: P(M) = [[18|30]], P(F) = [[15|30]], dan irisannya P(M ∩ F) = [[7|30]].',
      'Langkah 2: Karena terdapat irisan (tidak saling lepas), gunakan rumus P(M ∪ F) = P(M) + P(F) − P(M ∩ F).',
      'Langkah 3: P(M ∪ F) = [[18|30]] + [[15|30]] − [[7|30]] = [[26|30]] = [[13|15]].',
    ],
    answer: 'P(M ∪ F) = [[13|15]]',
  },
  {
    id: 'ex-4',
    topicId: 'bebas-bersyarat',
    title: 'Contoh 4 — Pengambilan Tanpa Pengembalian (Bersyarat)',
    problem:
      'Sebuah kotak peralatan laboratorium berisi 4 spidol biru dan 6 spidol hitam. Jika diambil 2 spidol satu per satu tanpa pengembalian, berapakah peluang terambilnya spidol pertama hitam dan spidol kedua biru?',
    steps: [
      'Langkah 1: Pengambilan pertama (Hitam): terdapat 6 hitam dari total 10 spidol → P(H₁) = [[6|10]].',
      'Langkah 2: Karena tidak dikembalikan, sisa spidol di kotak menjadi 9 (5 hitam, 4 biru). Peluang pengambilan kedua Biru dengan syarat pertama Hitam adalah P(B₂ | H₁) = [[4|9]].',
      'Langkah 3: Kalikan kedua peluang: P(H₁ ∩ B₂) = [[6|10]] × [[4|9]] = [[24|90]] = [[4|15]].',
    ],
    answer: 'P(H₁ ∩ B₂) = [[4|15]]',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: 'Ruang Sampel',
    context: 'Percobaan Koin di Kelas',
    question:
      'Tiga buah uang logam homogen dilambungkan bersamaan satu kali. Peluang munculnya minimal dua sisi Gambar (G) adalah ...',
    options: ['[[1|8]]', '[[3|8]]', '[[1|2]]', '[[5|8]]'],
    correctIndex: 2,
    explanation:
      'Ruang sampel 3 koin memiliki n(S) = 2³ = 8, yaitu {AAA, AAG, AGA, GAA, AGG, GAG, GGA, GGG}. Kejadian minimal 2 Gambar = {AGG, GAG, GGA, GGG} dengan n(A) = 4. Jadi P(A) = [[4|8]] = [[1|2]].',
  },
  {
    id: 2,
    topic: 'Ruang Sampel Dadu',
    context: 'Simulasi Permainan Dadu',
    question:
      'Dua buah dadu bermata enam dilambungkan bersama satu kali. Peluang munculnya jumlah kedua mata dadu sama dengan 9 atau 10 adalah ...',
    options: ['[[5|36]]', '[[7|36]]', '[[1|4]]', '[[11|36]]'],
    correctIndex: 1,
    explanation:
      'n(S) = 36. Jumlah 9: {(3,6),(4,5),(5,4),(6,3)} ada 4 titik. Jumlah 10: {(4,6),(5,5),(6,4)} ada 3 titik. Karena saling lepas, P = [[4 + 3|36]] = [[7|36]].',
  },
  {
    id: 3,
    topic: 'Peluang & Kombinasi',
    context: 'Seleksi Lomba Cerdas Cermat',
    question:
      'Dari 6 siswa putra dan 4 siswa putri kelas XII, dipilih 3 orang secara acak untuk mewakili SMAN 1 Balai Riam. Peluang terpilih 2 putra dan 1 putri adalah ...',
    options: ['[[3|10]]', '[[2|5]]', '[[1|2]]', '[[3|5]]'],
    correctIndex: 2,
    explanation:
      'n(S) = C(10,3) = 120. Banyak cara memilih 2 putra dan 1 putri adalah C(6,2) × C(4,1) = 15 × 4 = 60. Maka P(A) = [[60|120]] = [[1|2]].',
  },
  {
    id: 4,
    topic: 'Komplemen & Frekuensi Harapan',
    context: 'Kontrol Kualitas Perangkat',
    question:
      'Peluang sebuah lampu proyektor ruang kelas mengalami kerusakan sebelum 1 tahun adalah 0,04. Dari 250 unit lampu yang dipasang, perkiraan banyak lampu yang berfungsi baik (tidak rusak) selama 1 tahun adalah ...',
    options: ['10 unit', '235 unit', '240 unit', '246 unit'],
    correctIndex: 2,
    explanation:
      'P(baik) = 1 − P(rusak) = 1 − 0,04 = 0,96. Frekuensi harapan = 0,96 × 250 = 240 unit.',
  },
  {
    id: 5,
    topic: 'Tidak Saling Lepas',
    context: 'Survei Ekstrakurikuler',
    question:
      'Dari 40 siswa kelas XII, 24 siswa mengikuti Pramuka, 18 siswa mengikuti PMR, dan 8 siswa mengikuti keduanya. Jika dipilih 1 siswa secara acak, peluang terpilih siswa yang mengikuti Pramuka atau PMR adalah ...',
    options: ['[[13|20]]', '[[17|20]]', '[[19|20]]', '[[21|20]]'],
    correctIndex: 1,
    explanation:
      'P(Pramuka ∪ PMR) = [[24|40]] + [[18|40]] − [[8|40]] = [[34|40]] = [[17|20]].',
  },
  {
    id: 6,
    topic: 'Peluang Bersyarat',
    context: 'Undian Koperasi Sekolah',
    question:
      'Sebuah kotak undian koperasi berisi 5 kupon berhadiah utama dan 15 kupon hiburan. Jika 2 kupon diambil satu per satu tanpa pengembalian, peluang terambilnya kedua kupon berhadiah utama adalah ...',
    options: ['[[1|16]]', '[[1|19]]', '[[1|20]]', '[[5|38]]'],
    correctIndex: 1,
    explanation:
      'Pengambilan 1 (utama): [[5|20]] = [[1|4]]. Karena tanpa pengembalian, tersisa 4 utama dari 19 kupon. Jadi P = [[5|20]] × [[4|19]] = [[1|19]].',
  },
  {
    id: 7,
    topic: 'Kejadian Saling Bebas',
    context: 'Tes Kemampuan Akademik',
    question:
      'Peluang Raka lulus ujian praktik Matematika adalah 0,8 dan peluang Dina lulus adalah 0,75 secara mandiri. Peluang Raka lulus dan Dina tidak lulus adalah ...',
    options: ['0,15', '0,20', '0,60', '0,85'],
    correctIndex: 1,
    explanation:
      'Karena saling bebas, P(Raka lulus ∩ Dina tidak lulus) = P(R) × (1 − P(D)) = 0,8 × (1 − 0,75) = 0,8 × 0,25 = 0,20.',
  },
  {
    id: 8,
    topic: 'Permutasi Siklis & Peluang',
    context: 'Rapat Pengurus OSIS',
    question:
      'Lima pengurus OSIS termasuk Ketua dan Sekretaris duduk mengelilingi meja bundar. Peluang Ketua dan Sekretaris duduk berdampingan adalah ...',
    options: ['[[1|4]]', '[[1|3]]', '[[1|2]]', '[[2|3]]'],
    correctIndex: 2,
    explanation:
      'Total susunan melingkar n(S) = (5 − 1)! = 4! = 24. Jika Ketua & Sekretaris dianggap satu blok, maka n(A) = (4 − 1)! × 2! = 6 × 2 = 12. Peluang = [[12|24]] = [[1|2]].',
  },
];

export const HOTS_CASES: HotsCase[] = [
  {
    id: 'hots-1',
    title: 'Kasus 1 — Analisis Program Tryout SNBT & Teorema Bayes',
    scenario:
      'Berdasarkan data alumni sekolah, 60% siswa kelas XII mengikuti program Tryout Intensif SNBT. Dari siswa yang mengikuti Tryout Intensif, sebanyak 85% berhasil diterima di PTN impian. Sementara itu, dari siswa yang tidak mengikuti Tryout Intensif, hanya 45% yang diterima di PTN impian.',
    question:
      'Jika seorang alumni yang diterima di PTN impian dipilih secara acak untuk berbagi pengalaman, berapakah peluang ia berasal dari kelompok peserta Tryout Intensif?',
    options: [
      { label: '[[51|100]] (51,0%)', value: '[[51|100]]' },
      { label: '[[17|23]] (≈ 73,9%)', value: '[[17|23]]' },
      { label: '[[18|23]] (≈ 78,3%)', value: '[[18|23]]' },
      { label: '[[85|100]] (85,0%)', value: '[[85|100]]' },
    ],
    correctValue: '[[17|23]]',
    steps: [
      {
        label: 'Tahap 1 · Identifikasi Peluang Awal',
        prompt: 'Tentukan peluang siswa ikut Tryout P(T) dan tidak ikut P(Tᶜ) beserta peluang bersyarat kelulusannya!',
        hint: 'Ubah persentase menjadi desimal agar mudah dikalikan pada diagram pohon.',
        answerReveal:
          'P(T) = 0,60 dan P(L|T) = 0,85. Sedangkan P(Tᶜ) = 0,40 dan P(L|Tᶜ) = 0,45.',
      },
      {
        label: 'Tahap 2 · Hitung Peluang Total Lulus PTN P(L)',
        prompt: 'Gabungkan dua cabang kelulusan: lulus melalui Tryout dan lulus tanpa Tryout.',
        hint: 'P(L) = P(T)·P(L|T) + P(Tᶜ)·P(L|Tᶜ).',
        answerReveal:
          'P(L) = (0,60 × 0,85) + (0,40 × 0,45) = 0,51 + 0,18 = 0,69.',
      },
      {
        label: 'Tahap 3 · Peluang Bersyarat Terbalik P(T | L)',
        prompt: 'Bagi peluang irisan (ikut Tryout & Lulus) dengan peluang total Lulus!',
        hint: 'P(T|L) = [[0,51|0,69]], lalu sederhanakan pecahannya.',
        answerReveal:
          'P(T|L) = [[0,51|0,69]] = [[51|69]] = [[17|23]] ≈ 73,91%.',
      },
    ],
    conclusion:
      'Sebesar [[17|23]] (sekitar 73,9%) dari siswa yang lolos PTN ternyata berasal dari peserta Tryout Intensif. Ini menunjukkan efektivitas program latihan terstruktur.',
  },
  {
    id: 'hots-2',
    title: 'Kasus 2 — Keamanan PIN Loker Laboratorium Komputer',
    scenario:
      'Loker penyimpanan tablet di laboratorium komputer menggunakan kode PIN 4 digit berbeda yang dibentuk dari angka {1, 2, 3, 4, 5, 6}. Untuk mencegah tebakan acak, sistem hanya menerima kombinasi tertentu saat sesi praktikum.',
    question:
      'Jika 1 kombinasi PIN 4 digit berbeda dipilih secara acak dari ruang sampel tersebut, berapakah peluang terbentuknya bilangan genap yang nilainya lebih dari 4.000?',
    options: [
      { label: '[[7|30]]', value: '[[7|30]]' },
      { label: '[[1|4]]', value: '[[1|4]]' },
      { label: '[[11|45]]', value: '[[11|45]]' },
      { label: '[[3|10]]', value: '[[3|10]]' },
    ],
    correctValue: '[[7|30]]',
    steps: [
      {
        label: 'Tahap 1 · Hitung Ruang Sampel n(S)',
        prompt: 'Berapa banyak seluruh PIN 4 digit berbeda yang dapat dibentuk dari 6 angka?',
        hint: 'Gunakan aturan pengisian tempat (filling slots) atau Permutasi P(6,4).',
        answerReveal: 'n(S) = 6 × 5 × 4 × 3 = 360 kombinasi.',
      },
      {
        label: 'Tahap 2 · Pecah Kasus Syarat Ganda (> 4000 dan Genap)',
        prompt: 'Karena angka tidak boleh berulang, pisahkan kasus digit pertama genap ({4, 6}) dan digit pertama ganjil ({5})!',
        hint: 'Syarat > 4000 berarti digit ribuan ∈ {4, 5, 6}. Syarat genap berarti digit satuan ∈ {2, 4, 6}.',
        answerReveal:
          'Kasus A (awal 4 atau 6 = 2 pilihan): satuan tersisa 2 pilihan genap, 2 digit tengah = 4 × 3 = 12 → 2 × 2 × 12 = 48. Kasus B (awal 5 = 1 pilihan): satuan bisa {2,4,6} = 3 pilihan, tengah = 4 × 3 = 12 → 1 × 3 × 12 = 36.',
      },
      {
        label: 'Tahap 3 · Total Titik Sampel & Peluang',
        prompt: 'Jumlahkan hasil Kasus A dan B lalu bagi dengan n(S) = 360.',
        hint: 'n(A) = 48 + 36 = 84.',
        answerReveal: 'P(A) = [[84|360]] = [[7|30]] (sekitar 23,3%).',
      },
    ],
    conclusion:
      'Memecah syarat berdasarkan irisan angka pada digit pertama dan terakhir adalah kunci agar tidak terjadi perhitungan ganda pada soal kaidah pencacahan & peluang.',
  },
  {
    id: 'hots-3',
    title: 'Kasus 3 — Mitigasi Cuaca Turnamen Futsal Sekolah',
    scenario:
      'OSIS SMAN 1 Balai Riam merencanakan turnamen futsal antar-kelas selama dua hari berturut-turut (Sabtu dan Minggu) di lapangan terbuka. Berdasarkan prakiraan cuaca lokal, peluang hujan pada hari Sabtu adalah 0,30 dan pada hari Minggu adalah 0,40 (cuaca kedua hari saling bebas). Panitia harus menyewa tenda pelindung apabila minimal satu hari turun hujan.',
    question:
      'Berapakah peluang panitia pada akhirnya harus menggunakan tenda pelindung selama turnamen berlangsung?',
    options: [
      { label: '0,12 (12%)', value: '0,12' },
      { label: '0,42 (42%)', value: '0,42' },
      { label: '0,58 (58%)', value: '0,58' },
      { label: '0,70 (70%)', value: '0,70' },
    ],
    correctValue: '0,58',
    steps: [
      {
        label: 'Tahap 1 · Pahami Makna "Minimal Satu Hari Hujan"',
        prompt: 'Apa komplemen (lawan) dari kejadian "minimal satu hari hujan"?',
        hint: 'Lawan dari minimal satu kali hujan adalah tidak hujan sama sekali pada kedua hari.',
        answerReveal: 'Komplemennya adalah kejadian "Sabtu TIDAK hujan DAN Minggu TIDAK hujan".',
      },
      {
        label: 'Tahap 2 · Hitung Peluang Kedua Hari Cerah',
        prompt: 'Gunakan sifat komplemen dan saling bebas untuk menghitung P(Sabtu cerah ∩ Minggu cerah).',
        hint: 'P(Sabtu cerah) = 1 − 0,30 = 0,70; P(Minggu cerah) = 1 − 0,40 = 0,60.',
        answerReveal: 'P(kedua hari cerah) = 0,70 × 0,60 = 0,42.',
      },
      {
        label: 'Tahap 3 · Peluang Tenda Digunakan',
        prompt: 'Kurangkan 1 dengan peluang kedua hari cerah!',
        hint: 'P(minimal 1 hari hujan) = 1 − P(kedua hari cerah).',
        answerReveal: 'P(tenda digunakan) = 1 − 0,42 = 0,58 (58%).',
      },
    ],
    conclusion:
      'Karena peluang tenda terpakai mencapai 58% (> 50%), panitia sebaiknya memang menyiapkan tenda pelindung atau lapangan cadangan demi kelancaran acara.',
  },
];

export const REFERENCES_LIST = [
  {
    author: 'Dicky Susanto, dkk.',
    year: '2022',
    title: 'Matematika untuk SMA/SMK Kelas XII (Kurikulum Merdeka)',
    publisher: 'Jakarta: Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi.',
  },
  {
    author: 'As’ari, A. R., dkk.',
    year: '2018',
    title: 'Matematika SMA/MA/SMK/MAK Kelas XII (Edisi Revisi)',
    publisher: 'Jakarta: Kementerian Pendidikan dan Kebudayaan.',
  },
  {
    author: 'Walpole, R. E., Myers, R. H., Myers, S. L., & Ye, K.',
    year: '2017',
    title: 'Probability & Statistics for Engineers & Scientists (9th Ed.)',
    publisher: 'Boston: Pearson Education.',
  },
  {
    author: 'Tim Matematika SMAN 1 Balai Riam',
    year: '2026',
    title: 'Modul Ajar Interaktif Peluang & Statistika Berbasis Masalah Kontekstual',
    publisher: 'Balai Riam, Kabupaten Sukamara, Kalimantan Tengah.',
  },
];
