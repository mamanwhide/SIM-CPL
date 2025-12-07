/**
 * Mapping kode mata kuliah LAMA → BARU
 * Digunakan untuk migrasi data nilai historis setelah update struktur MK
 * 
 * Format:  'KODE_LAMA': 'KODE_BARU'
 */

export const mkCodeMapping: { [oldCode: string]: string } = {
  // ======================
  // TEKNIK ELEKTRO (TEL)
  // ======================
  
  // SEMESTER 1 - TEL
  'BB201': 'AW60910042105',    // Pendidikan Agama Islam / AIK I
  'KK8211': 'CW6202013101',     // Kalkulus / Kalkulus I
  'KK82205': 'CW6202013102',    // Fisika Dasar I / Fisika 1
  'KK82208': 'CW6202012103',    // Ilmu Bahan
  'KK82209': 'CW6202012104',    // Pengantar Teknik Elektro
  'KK82210': 'AW60910042101',   // Pendidikan Pancasila
  'KK82212': 'AW60910042103',   // Bahasa Indonesia
  'KK82301': 'AW60910042106',   // Bahasa Inggris
  'PK201': 'CW6202012104',      // Pengantar Teknik Elektro (duplicate)
  'PK205': 'CW6202013101',      // Kalkulus (duplicate)

  // SEMESTER 2 - TEL
  'BB202': 'AW60910042206',     // Al Islam Kemuhammadiyahan II
  'IK101': 'AW60910042202',     // Pendidikan Kewarganegaraan
  'KK82206': 'CW6202013205',    // Aljabar Linear
  'KK82213': 'CW6202014206',    // Fisika II+Praktikum
  'KK82214': 'CW6202012212',    // Integral Diferensial
  'KK82215': 'CW6202013208',    // Variabel Kompleks
  'KK82216': 'CW6202012209',    // Algoritma dan Pemrograman Dasar
  'KK82302': 'CW6202012210',    // Rangkaian Elektrik
  'PK202': 'CW6202013211',      // Kemagnetan dan Kelistrikan
  'PK203': 'CW6202012209',      // Algoritma (duplicate)
  'PK204': 'CW6202012210',      // Rangkaian Elektrik (duplicate)

  // SEMESTER 3 - TEL
  'IK102': 'CW6202012305',      // Elektronika Dasar
  'KK82207': 'CW6202013302',    // Kalkulus Lanjut
  'KK82219': 'CW6202013303',    // Sinyal dan Sistem
  'KK82220': 'CW6202012304',    // Medan Elektromagnetik
  'KK82221': 'CW6202012306',    // Pengukuran Besaran Listrik
  'KK82222': 'CW6202012307',    // Mesin Listrik
  'KK82237': 'CW6202012310',    // Sensor dan Tranduser
  'KK82303': 'CW6202012308',    // Elektronika Analog
  'KK82317': 'CW6202012309',    // Elektronika Digital
  'CW6202013301': 'CW6202013301', // Metode Numerik (already new)

  // SEMESTER 4 - TEL
  'IK103': 'CW6202012401',      // Mikroprosesor dan Mikrokontroler
  'KK82201': 'CW6202012402',    // Sistem Pengaturan Otomatis
  'KK82223': 'CW6202012411',    // Sistem Proteksi
  'KK82225': 'CW6202012403',    // Elektronika Daya
  'KK82226': 'CW6202012404',    // Mesin-Mesin Listrik
  'KK82228': 'CW6202012405',    // Komunikasi Data
  'KK82238': 'CW6202012406',    // Sistem Telekomunikasi
  'KK82304': 'CW6202012407',    // Rangkaian Digital
  'KK82318': 'CW6202012408',    // Antena dan Propagasi
  'KK82324': 'CW6202012409',    // Jaringan Komputer
  'CW6202012410': 'CW6202012410', // PLC (already new)
  'CW6202013412': 'CW6202013412', // Metode Statistik (already new)
  'CW6202012413': 'CW6202012413', // Arsitektur Komputer (already new)
  'CW6202012414': 'CW6202012414', // Pemrograman Berorientasi Objek (already new)

  // SEMESTER 5 - TEL (Konsentrasi Listrik)
  'IK104': 'CW6202012501',      // Instalasi Listrik
  'KK82227': 'CW6202012502',    // Sistem Tenaga Listrik
  'KK82230': 'CW6202012503',    // Pembangkitan Energi Listrik
  'KK82231': 'CW6202012505',    // Proteksi Sistem Tenaga
  'KK82232': 'CW6202012506',    // Kendali Motor Listrik
  'KK82233': 'CW6202012507',    // Gardu Induk
  'KK82234': 'CW6202012508',    // Transmisi dan Distribusi
  'KK82235': 'CW6202012509',    // Manajemen Energi Listrik
  'KK82236': 'CW6202012504',    // Teknologi Smart Grid
  'KK82329': 'CW6202013510',    // Kewirausahaan

  // SEMESTER 6 - TEL (Konsentrasi Listrik)  
  'IK105': 'CW6202012601',      // Perancangan Instalasi Listrik
  'IK107': 'CW6202012607',      // Audit Energi
  'KB822TEK00': 'CW6202012602', // Sistem SCADA
  'KB822TEK01': 'CW6202012603', // Keandalan Sistem Tenaga
  'KB822TEK02': 'CW6202012604', // Kualitas Daya Listrik
  'KB822TEK03': 'CW6202012605', // Proteksi Petir
  'KB822TEK04': 'CW6202012606', // Pencahayaan
  'KB822TEK05': 'CW6202012608', // Sistem Pentanahan
  'KB822TEK06': 'CW6202012609', // Pembangkit Energi Terbarukan
  'KB822TEK07': 'CW6202012610', // Sistem Proteksi Kebakaran
  
  // SEMESTER 6 - TEL (Konsentrasi Telekomunikasi)
  'KB822TL01': 'CW6202012611',  // Teknik Modulasi
  'KB822TL02': 'CW6202012612',  // Sistem Komunikasi Optik
  'KB822TL03': 'CW6202012613',  // Komunikasi Bergerak
  'KB822TL04': 'CW6202012614',  // Teknik Pengolahan Citra
  'KB822TL05': 'CW6202012615',  // Sistem Komunikasi Satelit
  'KB822TL07': 'CW6202012617',  // Jaringan Nirkabel
  'KB822TL08': 'CW6202012618',  // Perancangan PCB
  'KB822TL15': 'CW6202012625',  // Sistem Embedded

  // SEMESTER 7 - TEL (Konsentrasi Listrik)
  'IK106': 'CW6202012701',      // Metodologi Penelitian
  'KB822TEK08': 'CW6202012702', // Manajemen Proyek
  'KB822TEK09': 'CW6202012703', // K3 dan Lingkungan
  'KB822TEK10': 'CW6202012704', // (pilihan)
  'KB822TEK11': 'CW6202012705', // (pilihan)
  'KB822TEK12': 'CW6202012706', // (pilihan)
  'KB822TEK13': 'CW6202012707', // (pilihan)
  'KB822TEK14': 'CW6202012708', // (pilihan)
  'KB822TEK15': 'CW6202012709', // (pilihan)
  
  // SEMESTER 7 - TEL (Konsentrasi Telekomunikasi)
  'KB822TL06': 'CW6202012710',  // (pilihan)
  'KB822TL09': 'CW6202012711',  // (pilihan)
  'KB822TL10': 'CW6202012712',  // (pilihan)
  'KB822TL11': 'CW6202012713',  // (pilihan)
  'KB822TL12': 'CW6202012714',  // (pilihan)
  'KB822TL13': 'CW6202012715',  // (pilihan)
  'KB822TL14': 'CW6202012716',  // (pilihan)
  'KB822TL16': 'CW6202012718',  // (pilihan)
  
  // SEMESTER 7 & 8 - TEL Common
  'KK82240': 'CW6202012701',    // Metodologi Penelitian (duplicate)

  // SEMESTER 8 - TEL
  'BB82206': 'CW6202014801',    // KKN
  'BB82208': 'CW6202046802',    // Skripsi
  'BB82209': 'CW6202012803',    // Seminar Hasil

  // ======================
  // TEKNIK PENGAIRAN (TPG)  
  // ======================
  
  // SEMESTER 1 - TPG
  'KKN81206': 'AW60910041101',  // Al Islam Kemuhammadiyahan I
  'KKN81301': 'BW6222011102',   // Matematika I (Kalkulus Dasar I)
  'KKN81205': 'BW6222012103',   // Fisika Dasar

  // Note: Untuk prodi lain (ARS, PWK, IF) yang belum ter-update,
  // tambahkan mapping di sini sesuai pola yang sama
};

/**
 * Convert old MK code to new MK code
 * Returns original code if no mapping exists
 */
export function convertMKCode(oldCode: string): string {
  return mkCodeMapping[oldCode] || oldCode;
}

/**
 * Check if MK code is old format (needs conversion)
 */
export function isOldMKCode(code: string): boolean {
  return code in mkCodeMapping;
}
