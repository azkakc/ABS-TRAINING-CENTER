import { Instructor, TargetGroup, Facility, TrainingMaterial } from "./types";

export const CEO_PROFILE = {
  name: "Kokom Komariyah, S.Pd.I., M.Pd.",
  role: "Founder & CEO ABS Training Center",
  avatar: "https://cdn.phototourl.com/free/2026-05-27-caf4da5b-d44d-4cc1-8618-105903bfe01b.jpg", // Representative professional avatar
  bio: "Sebagai founder saya mempunyai semangat dan motivasi yang tinggi dalam mengembangkan program-program edukasi diberbagai bidang pelatihan serta dapat mengembangkan profit dibidang usaha dan jasa dalam bentuk kerja sama dengan Lembaga.",
  accomplishments: [
    "Pengelola Kegiatan Bela Negara CAKRA CENDEKIA RUMAH PINTAR (2009)",
    "Konsultan Kegiatan Bela Negara Tingkat Kabupaten Bogor di RUMAH PINTAR CENDEKIA 1 KOSTRAD (2014)",
    "Konsultan Instruktur TNI DIVIF 1 KOSTRAD Program Character Building Tingkat SMKN KCD Wilayah I Kab. Bogor (2019)",
    "Konsultan Instruktur Detasemen Markas Militer 1 Kostrad Program Character Building Tingkat SMKN KCD Wilayah III Kota Bekasi (2022)",
    "Konsultan Program Workshop Guru SMKN 1 Kota Depok (2024)",
    "Konsultan Team Building Kegiatan Seminar Karakter Building Gabungan Organisasi Wanita (GOW) Tingkat Kota Bogor (2025)",
    "Konsultan Team Building Kegiatan Seminar Karakter Building Tingkat Gabungan Organisasi Wanita (GOW) Kota Bogor (2025)",
    "Konsultan Team Building Kegiatan Workshop Remaja Unggul Dinas BPPKB Kota Bogor (2025)",
    "Konsultan Instruktur Kegiatan Program Barak Militer di Tingkat Kesatuan 328 DIVIF 1 KOSTRAD (2025)"
  ]
};

export const INSTRUCTORS: Instructor[] = [
  {
    name: "Kolonel M. ERVAN Efendi",
    role: "Instruktur Utama",
    rank: "Kolonel",
    unit: "KEMHAN (Kementerian Pertahanan RI)",
    address: "Jl. Medan Merdeka Barat No.13 - 14 Gambir",
    experiences: [
      "BA DIKLAT Kementerian Pertahanan RI",
      "Spesialis Manajemen Diklat Bela Negara & Kepemimpinan Strategis"
    ]
  },
  {
    name: "H. EDDY SISWANTO, A.Md., CMT.",
    role: "Instruktur Senior / Master Trainer",
    rank: "SERSAN MAYOR",
    unit: "DIVISI INFANTERI 1 KOSTRAD",
    address: "Jl. Raya Jakarta-Bogor KM.39 Cilodong Kota Depok",
    experiences: [
      "Batisi Puanter Ster Divif 1 KOSTRAD",
      "Telah Mengikuti Pelatihan 'CERTIFIED MASTER TRAINER' - Kupang, 19 Mei 2022",
      "Telah Mengikuti Pelatihan 'Impressive Communication & Effective Writing Skill' - Jakarta, Oktober 2022",
      "Telah Mengikuti Pelatihan 'CERTIFIED PUBLIC SPEAKING (C.PS)' - 23 Januari 2024",
      "Latma Ausindo Australia - 1998",
      "Satgas Jaring Merah Aceh - 2003",
      "Latma Malindo Malaysia - 2006",
      "Satgas Maluku - 2008",
      "Latma Garuda Shield - 2012",
      "Explore Arab Saudi RSLF - 2013",
      "Satgas Karhutla Riau - 2014",
      "Satgas Kemanusiaan Nepal - 2015",
      "JE HA DR Thailand - 2019",
      "Latma ADT Perancis - 2023"
    ]
  },
  {
    name: "Mohammad Nurkholis",
    role: "Instruktur Taktikal & Lapangan",
    rank: "Kopda",
    unit: "KOSTRAD (TA Denma Divif 1 Kostrad)",
    address: "Jl. Raya Jakarta-Bogor KM.39 Cilodong Kota Depok",
    experiences: [
      "Pelatih Kedisiplinan & Pembina PBB",
      "Latma Safkar Indopura - 2011",
      "Latma Garuda Shield - 2015",
      "Satgas Pamtas RI - Malaysia - 2019"
    ]
  },
  {
    name: "SIDIK SUPRIANI",
    role: "Instruktur Pendamping & Tonkom",
    rank: "2 E (Bintara)",
    unit: "DENMA DIVIF 1 KOSTRAD",
    address: "Jl. Raya Jakarta-Bogor KM.39 Cilodong Kota Depok",
    experiences: [
      "Batatra Tonkom Denma Divif 1 Kostrad",
      "Pelatih Ketangkasan, Outbound, dan Komunikasi Lapangan"
    ]
  },
  {
    name: "FUAD FAUZI",
    role: "Instruktur Lapangan & Genderang",
    rank: "1 E (Tantama)",
    unit: "DENMA DIVIF 1 KOSTRAD",
    address: "Jl. Raya Jakarta-Bogor KM.39 Cilodong Kota Depok",
    experiences: [
      "TA Genderang Denma Divif 1 Kostrad",
      "Pelatih Kedisiplinan, Baris-Berbaris, dan Ketahanan Mental"
    ]
  },
  {
    name: "Dr. Kun Nurachadijat, SE. MBA",
    role: "Senior Coach & Akademisi",
    rank: "Coach / Dosen",
    unit: "STAI Kharisma / YP-Karya",
    address: "Cicurug - Sukabumi / Semplak - Bogor",
    experiences: [
      "Profesor Kehormatan Instituto Educando Par Paz Brazil",
      "Dosen Pasca Sarjana & Trainer Profesional Manajemen Strategis",
      "Staf Ahli BUMD Kabupaten Bogor",
      "Dekan FEB Universitas Binawan, Jakarta",
      "Rektor / Ketua YP-Karya, Serang",
      "Perwira Sidang KTT Non Blok 1992"
    ]
  }
];

export const TARGETS: TargetGroup[] = [
  { id: "tk", name: "Taman Kanak-kanak", badge: "TK", description: "Pengenalan karakter dasar, kepatuhan, kebersamaan, dan ketangkasan fisik yang menyenangkan.", icon: "Smile" },
  { id: "sd", name: "Sekolah Dasar", badge: "SD", description: "Penanaman akhlak mulia, disiplin belajar, kemandirian awal, dan rasa cinta tanah air.", icon: "BookOpen" },
  { id: "smp", name: "Sekolah Menengah Pertama", badge: "SMP & MTs", description: "Pembentukan mental tangguh, anti-bullying, etika pergaulan, dan kerjasama regu/tim.", icon: "Users" },
  { id: "sma", name: "Sekolah Menengah Atas", badge: "SMA, SMK & MA", description: "Latihan Dasar Kepemimpinan (LDKS), pembinaan organisasi, kesiapan fisik/mental bela negara.", icon: "Award" },
  { id: "mahasiswa", name: "Mahasiswa Perguruan Tinggi", badge: "KAMPUS", description: "Bela negara strategis, manajemen taktis, kepemimpinan publik, dan ketahanan mental kelompok.", icon: "GraduationCap" }
];

export const FACILITIES: Facility[] = [
  {
    name: "Ujung Rimba Camp",
    type: "Pusat Diklat Character Building & Lintas Alam",
    description: "Camp petualangan berkonsep menyatu dengan rimba raya hutan pegunungan yang asri. Dirancang khusus untuk menggembleng fisik dan mental melalui rintangan Lintas Alam, simulasi navigasi, penyamaran taktis, serta upacara inagurasi penutupan camp yang megah dan khidmat.",
    stats: "Hutan Pegunungan Rimba & 9 Rintangan Lintas Alam",
    location: "Cisarua, Bogor",
    imagePlaceholderId: "ujung_rimba",
    image: "https://cdn.phototourl.com/free/2026-05-27-8b1ef3d7-2ee3-428d-bfff-c25058826bca.webp"
  },
  {
    name: "Agrowisata Hambalang Sentul",
    type: "Fasilitas Outdoor & Edu-tourism",
    description: "Kawasan bernuansa hijau pegunungan dengan rintangan outbound lengkap, aula terbuka, area halang rintang dasar, dan trek ketangkasan alam bebas.",
    stats: "Ketinggian Sejuk & Area Luas",
    location: "Sentul, Bogor",
    imagePlaceholderId: "hambalang",
    image: "https://cdn.phototourl.com/free/2026-05-27-85b80d99-9383-4e88-8bdb-d8945927c73d.jpg"
  },
  {
    name: "Gayatri Camp Puncak",
    type: "Fasilitas Berkemah & Survival",
    description: "Kawasan perkemahan dataran tinggi dengan pemandangan langsung ke Gunung Gede Pangrango. Sangat ideal untuk materi survival dasar, jurit malam, dan kerja sama tim.",
    stats: "Lembah Pegunungan & Hutan Pinus",
    location: "Cisarua Puncak, Bogor",
    imagePlaceholderId: "gayatri",
    image: "https://cdn.phototourl.com/free/2026-05-27-a4d1aa01-0399-45d7-b991-cd30126d171d.png"
  },
  {
    name: "Barak Militer DIVIF 1 KOSTRAD",
    type: "Fasilitas Pelatihan Semi-Militer",
    description: "Menggunakan sarana barak militer resmi untuk merasakan iklim kedisiplinan prajurit yang sesungguhnya. Kegiatan meliputi bangun pagi terjadwal, makan komando, dan tata tertib barak.",
    stats: "Pangkalan Militer Resmi",
    location: "Cilodong, Depok",
    imagePlaceholderId: "barak",
    image: "https://cdn.phototourl.com/free/2026-05-27-b54244dc-782d-4a0d-83c9-a586e70f2920.jpg"
  },
  {
    name: "Denpom Divif 1 Kostrad",
    type: "Fasilitas Pelatihan Karakter",
    description: "Kegiatan bela negara dan pelatihan kepemimpinan yang diselenggarakan langsung di markas Detasemen Polisi Militer (Denpom) Divif 1 Kostrad, Ciluer, Bogor. Memberikan pengalaman lingkungan semi-militer yang sangat disiplin, aman, dan berwibawa.",
    stats: "Markas Denpom Militer Resmi",
    location: "Ciluer, Bogor",
    imagePlaceholderId: "denpom",
    image: "https://cdn.phototourl.com/free/2026-05-27-845dba0d-b74f-4f12-87ca-4ebcf4489777.jpg"
  }
];

export const TRAINING_MATERIALS: TrainingMaterial[] = [
  { title: "Leadership & Kepemimpinan Dasar", description: "Membentuk kemampuan mengarahkan regu, mengambil keputusan cepat, serta bertanggung jawab penuh atas tugas." },
  { title: "Pembentukan Karakter Positif", description: "Berfokus pada integritas diri, kejujuran, sportivitas, menghargai orang tua/guru, serta budi pekerti luhur." },
  { title: "Kedisiplinan & Mental Tangguh", description: "Mengurangi rasa manja, melatih ketangguhan menghadapi tekanan fisik dan mental dalam Semi-Military Camp." },
  { title: "Etika, Sikap & Tata Krama", description: "Menanamkan sopan santun penghormatan, etos berbicara, tata tertib makan bersama, dan norma berpakaian." },
  { title: "Kerja Sama Tim (Teamwork)", description: "Mengikis keegoisan pribadi, membangun loyalitas korsa (korps), serta mengutamakan kepentingan kelompok." },
  { title: "Bela Negara & Wawasan Kebangsaan", description: "Menumbuhkan jiwa patriotisme, bangga terhadap tanah air Indonesia, serta memahami nilai Pancasila." },
  { title: "Survival Dasar & Ketahanan Mental", description: "Latihan bertahan hidup di alam bebas, orientasi peta kompas, menghadapi kendala air/makanan terbatas." },
  { title: "Latihan Baris-Berbaris (PBB)", description: "Mendasari kebiasaan sigap, kekompakan gerak, daya instruksi, serta kepatuhan mutlak pada pimpinan." }
];

export const UJUNG_RIMBA_LINTAS_ALAM = [
  {
    title: "Penyamaran",
    description: "Teknik kamuflase diri menggunakan media alam (tanah, daun) untuk melatih kesiapsiagaan taktis dan pembauran dengan lingkungan sekitar.",
    icon: "ShieldAlert"
  },
  {
    title: "Navigasi Darat",
    description: "Belajar membaca arah mata angin, menggunakan peta topografi, serta kompas prisma untuk menentukan koordinat sasaran di hutan.",
    icon: "Compass"
  },
  {
    title: "Long Malap (Pertolongan Pertama)",
    description: "Pelatihan evakuasi darurat, pembuatan tandu darurat, penanganan luka lapangan (Long Malap) demi keselamatan tim.",
    icon: "Heart"
  },
  {
    title: "Panca Indra",
    description: "Simulasi mempertajam kepekaan panca indra di malam hari demi mendeteksi suara, gerakan, serta tanda bahaya di sekeliling.",
    icon: "Eye"
  },
  {
    title: "Jaring Mendarat",
    description: "Rintangan memanjat jaring tali setinggi beberapa meter untuk melatih kekuatan otot tangan, keseimbangan, serta keberanian ketinggian.",
    icon: "Network"
  },
  {
    title: "Rayapan",
    description: "Merayap di bawah rintangan kawat berduri rendah di atas tanah berlumpur, melatih kerendahan hati dan ketangguhan fisik.",
    icon: "MoveRight"
  },
  {
    title: "Naik Togle",
    description: "Teknik menyeberangi rintangan jurang atau tali silang dengan tumpuan tali gantung demi meningkatkan keseimbangan dinamis.",
    icon: "Workflow"
  },
  {
    title: "Wawasan Kebangsaan",
    description: "Materi bela negara dan materi sejarah kepahlawanan nasional untuk memperkokoh cinta NKRI sejak usia dini.",
    icon: "Flag"
  },
  {
    title: "Inagurasi",
    description: "Upacara api unggun malam penutupan camp yang sangat khidmat, pembacaan ikrar janji karakter bimbingan, dan pembasuhan bendera.",
    icon: "Flame"
  }
];

export const LEGALITY_OFFICIAL = {
  company: "CV Azka Berkarya Sejahtera",
  brand: "Akselerasi Berkarakter Sejati (ABS Training Center)",
  notary: "Dwi Sudjajik, SH, M.Kn — No: 01 Tanggal 21 Januari 2020",
  kemenkumham: "AHU-0008669-AH.01.14 Tahun 2020",
  npwp: "42.797.918.2-403.000",
  foundedDate: "21 Januari 2020",
  addressMain: "Perum Alam Persada Cibinong, Jl. Kramat RT 03/02 Kel. Harapan Jaya, Kec. Cibinong, Kabupaten Bogor, Jawa Barat - 16914",
  addressFlyer: "Alam Persada Cibinong Blok E02 Kel. Cikaret, Kec. Cibinong, Kab. Bogor, Jawa Barat"
};

export const CONTACT_INFO = {
  phone: "0812-8804-0454",
  phoneFormatted: "+62 812-8804-0454",
  email: "Kkomariyah@gmail.com",
  instagramUrl: "https://instagram.com/instruktur_tni",
  instagramUsername: "instruktur_tni",
  tiktokUrl: "https://www.tiktok.com/@abs.traing.center",
  tiktokUsername: "abs.traing.center",
  youtubeUrl: "https://youtube.com/@ABSTrainingCenterOfficial",
  youtubeName: "ABS Training Center Official",
  blogUrl: "http://azkacharacterbuildingtrainingcenter.blogspot.com/"
};
