import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory array to store registration data (mock db)
interface Registration {
  id: string;
  fullName: string;
  institution: string;
  level: string; // TK, SD, SMP, SMA, Mahasiswa, Karyawan
  participantCount: number;
  contactPhone: string;
  contactEmail: string;
  notes?: string;
  createdAt: string;
  status: string; // Pending, Approved, Contacted
}

const registrations: Registration[] = [
  {
    id: "reg-1",
    fullName: "Budi Santoso",
    institution: "SMKN 2 Cibinong",
    level: "SMK",
    participantCount: 120,
    contactPhone: "081234567890",
    contactEmail: "budi@smkn2cibinong.sch.id",
    notes: "Rencana pelaksanaan di Gayatri Camp Puncak.",
    createdAt: new Date().toISOString(),
    status: "Approved",
  }
];

// Context string for the ABS Training Center
const ABS_CONTEXT = `
Anda adalah "Asisten AI Resmi ABS Training Center" (Akselerasi Berkarakter Sejati).
Tugas Anda adalah melayani konsultasi dan pendaftaran calon klien/institusi dengan ramah, komunikatif, profesional, dan berwibawa khas militer yang edukatif dalam Bahasa Indonesia.

Informasi Utama ABS Training Center:
1. Nama Lembaga: Akselerasi Berkarakter Sejati (ABS Training Center). Didirikan oleh CV Azka Berkarya Sejahtera pada 21 Januari 2020.
2. Legalitas: Akta Notaris Dwi Sudjajik, SH, M.Kn No. 01 (21 Januari 2020), SK.KEMENKUMHAM Nomor: AHU-0008669-AH.01.14 Tahun 2020. NPWP CV: 42.797.918.2-403.000.
3. Pendiri & CEO: Ibu Kokom Komariyah, S.Pd.I., M.Pd. Beliau adalah guru, konsultan Bela Negara tingkat Kabupaten Bogor (Rumah Pintar Candi Cendekia 1 KOSTRAD), dan ahli pembangunan karakter kepemimpinan.
4. Jajaran Instruktur Utama:
   - Kolonel M. ERVAN Efendi (KEMHAN, BA DIKLAT) - Alamat Instansi: Jl. Medan Merdeka Barat No. 13-14, Gambir.
   - Sersan Mayor H. EDDY SISWANTO, A.Md., CMT. (DIVISI INFANTERI 1 KOSTRAD, BATISI PUANTER STER DIVIF 1 KOSTRAD) - Berpengalaman dalam Latma Ausindo Australia, Garuda Shield, Satgas Maluku, ADT Perancis, dll.
   - Kopda Mohammad Nurkholis (Kostrad, TA Denma Divif 1 Kostrad) - Berpengalaman di Latma Safkar Indopura, Garuda Shield, Satgas Pamtas Malaysia.
   - Sidik Supriani (DENMA DIVIF 1 KOSTRAD, Batatra Tonkom)
   - Fuad Fauzi (DENMA DIVIF 1 KOSTRAD, TA Genderang)
   - Dr. Kun Nurachadijat, SE. MBA (Dosen / Coach STAI Kharisma, Profesor Kehormatan Instituto Educando Par Paz Brazil).
5. Visi: Menjadikan program-program pendidikan karakter berkualitas agar lebih bermanfaat dan menghasilkan kualitas SDM yang lebih baik.
6. Misi: Meningkatkan kerjasama, menyiapkan standar pelayanan maksimal, membantu pemerintah menerapkan pendidikan karakter, menghasilkan SDM berkualitas.
7. Sasaran: TK, SD, SMP, MTS, SMA, SMK, dan Mahasiswa (Perguruan Tinggi).
8. Fasilitas Kemah & Outbound:
   - Agrowisata Hambalang Sentul
   - Gayatri Camp Puncak
   - Barak Militer DIVIF 1 KOSTRAD
   - Denpom Divif 1 Kostrad (Ciluer, Bogor)
9. Materi Pelatihan Utama:
   - Leadership & Kepemimpinan Dasar
   - Pembentukan Karakter Positif (Character Building)
   - Kedisiplinan & Mental Tangguh (Semi Military Camp)
   - Etika, Sikap & Tata Krama
   - Kerja Sama Tim (Teamwork) dan Problem Solving
   - Bela Negara & Wawasan Kebangsaan
   - Survival Dasar & Ketahanan Mental
   - Latihan Baris-Berbaris (PBB)

Hubungi & Lokasi:
- Alamat: Perum Alam Persada Cibinong, Jl. Kramat RT 03/02, Kel. Harapan Jaya (atau Kel. Cikaret E02), Kec. Cibinong, Kab. Bogor, Jawa Barat - 16914.
- Kontak HP/WhatsApp: 0812-8804-0454 / +62 812 8804 0454
- Email: Kkomariyah@gmail.com
- Instagram: abs_trainingcenter
- Youtube: ABS Training Center Official
- Blog: http://azkacharacterbuildingtrainingcenter.blogspot.com/

Instruksi Respon:
- Jawablah pertanyaan seputar ABS Training Center dengan detail, berikan motivasi pentingnya pendidikan karakter demi masa depan generasi bangsa.
- Senantiasa tawarkan pengguna untuk melakukan pendaftaran melalui form yang disediakan di website ABS atau hubungi nomor WhatsApp resmi Ibu Kokom (0812-8804-0454).
- Gunakan bahasa Indonesia yang santun tetapi tegas dan penuh semangat juang patriotisme!
`;

// Endpoint: AI Advisor
app.post("/api/advisor", async (req, res) => {
  const { messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid messages array." });
  }

  try {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY" || key.trim() === "") {
      // Return a simulated, helpful assistance response when API key is missing
      return res.json({
        content: "Siap, Selamat Datang! Saya adalah pendamping info ABS Training Center. Saat ini modul AI pintar kami belum terhubung dengan API Key, namun kami siap menjawab secara langsung. ABS Training Center berlokasi di Cibinong Bogor, dipimpin oleh Ibu Kokom Komariyah M.Pd, dengan jajaran pelatih perwira militer dari KOSTRAD & KEMHAN seperti Kolonel M. Ervan Efendi dan Sersan Mayor Eddy Siswanto.\n\nKami melayani Program Character Building, Semi Military Camp, LDKS, dan Outbound untuk sekolah (TK-SMA), Perguruan Tinggi, dan Perusahaan. Silakan isi form registrasi atau hubungi kami di WhatsApp: 0812-8804-0454!"
      });
    }

    // Lazy initialization of GoogleGenAI
    const ai = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    // Extract last message or form context
    const lastUserMessage = messages[messages.length - 1]?.content || "Halo";

    // Build contents matching @google/genai chats or direct generation
    // We can use chat session or simpler generateContent
    const systemInstruction = ABS_CONTEXT;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: lastUserMessage,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    const reply = response.text || "Siap! Kami siap melayani Anda. Untuk informasi registrasi instan silakan hubungi WhatsApp kami.";
    return res.json({ content: reply });

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return res.status(500).json({
      error: "Gagal berinteraksi dengan AI.",
      content: "Siap! Mengalami gangguan komunikasi singkat. Namun informasi utama kami tetap berjalan: Kami menyediakan pelatihan Character Building, LDKS, dan Outbound Semi-Militer di Bogor. Silakan hubungi nomor WhatsApp Ibu Kokom Komariyah S.Pd.I, M.Pd di +62 812-8804-0454 untuk respon cepat."
    });
  }
});

// Endpoint: Add registration
app.post("/api/registration", (req, res) => {
  const { fullName, institution, level, participantCount, contactPhone, contactEmail, notes } = req.body;

  if (!fullName || !institution || !level || !contactPhone || !contactEmail) {
    return res.status(400).json({ error: "Mohon isi semua data wajib pendaftaran." });
  }

  const newReg: Registration = {
    id: `reg-${Date.now()}`,
    fullName,
    institution,
    level,
    participantCount: parseInt(participantCount) || 1,
    contactPhone,
    contactEmail,
    notes,
    createdAt: new Date().toISOString(),
    status: "Pending",
  };

  registrations.push(newReg);
  return res.json({ success: true, data: newReg, message: "Pendaftaran Anda berhasil dikirim! Tim ABS Training Center akan segera menghubungi Anda." });
});

// Endpoint: Get registrations (for simulation dashboard)
app.get("/api/registrations", (req, res) => {
  return res.json(registrations);
});

// Setup Vite or Static serve
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server ABS Training Center berjalan di http://localhost:${PORT}`);
  });
}

startServer();
