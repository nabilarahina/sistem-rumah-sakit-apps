import { AgentName, SimulationResult } from '../types';

/**
 * Simulates the processing of a user query by the Hospital System Coordinator.
 * This logic mirrors the original HTML/JS logic provided.
 */
export const processQuery = async (query: string): Promise<SimulationResult> => {
  // Simulate network delay for realistic "AI Thinking" effect
  await new Promise(resolve => setTimeout(resolve, 1200));

  const lowerQuery = query.toLowerCase();
  const timestamp = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

  let agent: AgentName = AgentName.COORDINATOR;
  let intent = "Pengenalan maksud gagal.";
  let details = "Tidak ada detail yang diekstraksi.";
  let response_text = "";

  // 1. Informasi Medis
  if (lowerQuery.includes('kondisi') || lowerQuery.includes('dvt') || lowerQuery.includes('penyakit') || lowerQuery.includes('perawatan')) {
    agent = AgentName.MEDICAL;
    intent = "Informasi Medis";
    // Extract last 3 words as keywords simulation
    const keywords = query.split(' ').slice(-3).join(' ');
    details = `Kata kunci: ${keywords}. Menggunakan Pencarian Google untuk grounding [4].`;
    
    response_text = `Berdasarkan permintaan Anda mengenai topik kesehatan tersebut, Agen Informasi Medis telah menyintesis informasi dari sumber terpercaya (via Google Search) [8].\n\nJika ini mengenai Trombosis Vena Dalam (DVT), ini adalah kondisi di mana gumpalan darah (trombus) terbentuk di satu atau lebih vena dalam tubuh, biasanya di kaki. Fokus informasi disajikan dalam format yang jelas, mudah dipahami, dan menghindari jargon medis teknis yang tidak perlu [8].`;
  
  // 2. Penjadwalan
  } else if (lowerQuery.includes('jadwal') || lowerQuery.includes('janji temu') || lowerQuery.includes('dokter')) {
    agent = AgentName.APPOINTMENT;
    intent = "Penjadwalan Janji Temu";
    details = `Mencari slot waktu dan dokter yang diminta.`;
    response_text = `Permintaan dijadwalkan untuk diproses oleh Agen Penjadwalan Janji Temu. Sistem sedang memeriksa ketersediaan sumber daya dokter dan ruang konsultasi.`;
  
  // 3. Manajemen Pasien
  } else if (lowerQuery.includes('daftar') || lowerQuery.includes('status pasien') || lowerQuery.includes('cek rawat inap')) {
    agent = AgentName.PATIENT;
    intent = "Manajemen Pasien";
    details = `Mengambil ID Pasien dan status.`;
    response_text = `Permintaan dialihkan ke Agen Manajemen Pasien untuk verifikasi identitas dan status layanan saat ini.`;
  
  // 4. Pelaporan Keuangan/Operasional
  } else if (lowerQuery.includes('laporan kas') || lowerQuery.includes('efisiensi operasional') || lowerQuery.includes('billing')) {
    agent = AgentName.REPORT;
    intent = "Pelaporan Rumah Sakit (Keuangan/Operasional)";
    details = `Memerlukan akses ke modul keuangan SIMRS untuk menghasilkan data akurat [2, 9].`;
    response_text = `Permintaan dialihkan ke Agen Pembuat Laporan Rumah Sakit. Laporan akan dibuat mencakup metrik efisiensi dan analisis penerimaan kas terbaru [10].`;
  
  } else {
    // Fallback
    agent = AgentName.COORDINATOR;
    intent = "Maksud tidak jelas. Menunggu klarifikasi.";
    details = "Silakan perjelas maksud permintaan Anda.";
    response_text = `Maaf, Koordinator Sistem belum dapat mengidentifikasi maksud spesifik. Mohon berikan informasi lebih lanjut (misalnya: tambahkan kata 'jadwal', 'diagnosa', atau 'laporan').`;
  }

  return {
    agent,
    intent,
    details,
    response: response_text,
    timestamp
  };
};