// CPL Data for all Prodi - JANGAN include closing bracket!
module.exports = `// ===== CPL (CAPAIAN PEMBELAJARAN LULUSAN) =====
export interface CPL {
  kode: string;
  prodiKode: string;
  deskripsi: string;
  kategori: 'sikap' | 'pengetahuan' | 'keterampilan_umum' | 'keterampilan_khusus';
}

export const cplData: CPL[] = [
  // CPL TEKNIK ELEKTRO
  { kode: 'CPL1', prodiKode: 'TEL', deskripsi: 'Mampu menerapkan etika profesi dan nilai keislaman dalam bidang teknik elektro', kategori: 'sikap' },
  { kode: 'CPL2', prodiKode: 'TEL', deskripsi: 'Mampu merancang sistem tenaga listrik dan konversi energi', kategori: 'keterampilan_khusus' },
  { kode: 'CPL3', prodiKode: 'TEL', deskripsi: 'Mampu menganalisis dan merancang sistem kontrol dan otomasi', kategori: 'keterampilan_khusus' },
  { kode: 'CPL4', prodiKode: 'TEL', deskripsi: 'Mampu menguasai elektronika daya dan rangkaian listrik', kategori: 'pengetahuan' },
  { kode: 'CPL5', prodiKode: 'TEL', deskripsi: 'Mampu menggunakan software simulasi (MATLAB, PSCAD, ETAP)', kategori: 'keterampilan_umum' },
  { kode: 'CPL6', prodiKode: 'TEL', deskripsi: 'Mampu merancang sistem telekomunikasi dan jaringan', kategori: 'keterampilan_khusus' },
  { kode: 'CPL7', prodiKode: 'TEL', deskripsi: 'Mampu mengembangkan sistem embedded dan IoT', kategori: 'keterampilan_khusus' },
  { kode: 'CPL8', prodiKode: 'TEL', deskripsi: 'Mampu membuat dokumentasi teknis dan presentasi profesional', kategori: 'keterampilan_umum' },
  
  // CPL TEKNIK PENGAIRAN
  { kode: 'CPL1', prodiKode: 'TPG', deskripsi: 'Mampu menerapkan etika profesi dan nilai keislaman dalam teknik pengairan', kategori: 'sikap' },
  { kode: 'CPL2', prodiKode: 'TPG', deskripsi: 'Mampu merancang sistem irigasi dan drainase', kategori: 'keterampilan_khusus' },
  { kode: 'CPL3', prodiKode: 'TPG', deskripsi: 'Mampu menganalisis hidrologi dan hidrolika', kategori: 'keterampilan_khusus' },
  { kode: 'CPL4', prodiKode: 'TPG', deskripsi: 'Mampu menguasai manajemen sumber daya air', kategori: 'pengetahuan' },
  { kode: 'CPL5', prodiKode: 'TPG', deskripsi: 'Mampu menggunakan software teknik sipil (AutoCAD, Civil3D, HEC-RAS)', kategori: 'keterampilan_umum' },
  { kode: 'CPL6', prodiKode: 'TPG', deskripsi: 'Mampu merancang bangunan air dan bendungan', kategori: 'keterampilan_khusus' },
  { kode: 'CPL7', prodiKode: 'TPG', deskripsi: 'Mampu melakukan analisis dampak lingkungan', kategori: 'keterampilan_khusus' },
  { kode: 'CPL8', prodiKode: 'TPG', deskripsi: 'Mampu membuat laporan teknis dan dokumentasi proyek', kategori: 'keterampilan_umum' },
  
  // CPL ARSITEKTUR
  { kode: 'CPL1', prodiKode: 'ARS', deskripsi: 'Mampu menunjukkan integritas, etika profesi, nilai-nilai keislaman dalam praktik arsitektur', kategori: 'sikap' },
  { kode: 'CPL2', prodiKode: 'ARS', deskripsi: 'Mampu merancang bangunan, interior, tapak secara kreatif dan berkelanjutan', kategori: 'keterampilan_khusus' },
  { kode: 'CPL3', prodiKode: 'ARS', deskripsi: 'Mampu menganalisis sistem struktur beton, baja, dan konstruksi bangunan', kategori: 'keterampilan_khusus' },
  { kode: 'CPL4', prodiKode: 'ARS', deskripsi: 'Mampu mengkaji sejarah arsitektur dan perkembangan kontemporer', kategori: 'pengetahuan' },
  { kode: 'CPL5', prodiKode: 'ARS', deskripsi: 'Mampu menghasilkan komunikasi visual arsitektur (2D, 3D, BIM)', kategori: 'keterampilan_umum' },
  { kode: 'CPL6', prodiKode: 'ARS', deskripsi: 'Mampu merancang struktur, konstruksi, material, dan detail bangunan', kategori: 'keterampilan_khusus' },
  { kode: 'CPL7', prodiKode: 'ARS', deskripsi: 'Mampu merancang sistem utilitas dan kenyamanan bangunan', kategori: 'keterampilan_khusus' },
  { kode: 'CPL8', prodiKode: 'ARS', deskripsi: 'Mampu menghasilkan gambar kerja dan laporan teknis-ilmiah', kategori: 'keterampilan_khusus' },
  
  // CPL PERENCANAAN WILAYAH DAN KOTA
  { kode: 'CPL1', prodiKode: 'PWK', deskripsi: 'Mampu menerapkan etika profesi dan nilai keislaman dalam perencanaan wilayah', kategori: 'sikap' },
  { kode: 'CPL2', prodiKode: 'PWK', deskripsi: 'Mampu merencanakan tata ruang wilayah dan kota', kategori: 'keterampilan_khusus' },
  { kode: 'CPL3', prodiKode: 'PWK', deskripsi: 'Mampu menganalisis dan merancang infrastruktur perkotaan', kategori: 'keterampilan_khusus' },
  { kode: 'CPL4', prodiKode: 'PWK', deskripsi: 'Mampu menguasai teori perencanaan dan pembangunan wilayah', kategori: 'pengetahuan' },
  { kode: 'CPL5', prodiKode: 'PWK', deskripsi: 'Mampu menggunakan software GIS dan perencanaan (ArcGIS, QGIS)', kategori: 'keterampilan_umum' },
  { kode: 'CPL6', prodiKode: 'PWK', deskripsi: 'Mampu merancang sistem transportasi dan mobilitas kota', kategori: 'keterampilan_khusus' },
  { kode: 'CPL7', prodiKode: 'PWK', deskripsi: 'Mampu melakukan analisis ekonomi dan sosial wilayah', kategori: 'keterampilan_khusus' },
  { kode: 'CPL8', prodiKode: 'PWK', deskripsi: 'Mampu membuat dokumen perencanaan dan presentasi publik', kategori: 'keterampilan_umum' },
  
  // CPL INFORMATIKA
  { kode: 'CPL1', prodiKode: 'IF', deskripsi: 'Mampu menerapkan etika profesi dan nilai keislaman dalam bidang informatika', kategori: 'sikap' },
  { kode: 'CPL2', prodiKode: 'IF', deskripsi: 'Mampu mengembangkan aplikasi berbasis komputer dengan berbagai platform', kategori: 'keterampilan_khusus' },
  { kode: 'CPL3', prodiKode: 'IF', deskripsi: 'Mampu merancang dan mengelola basis data', kategori: 'keterampilan_khusus' },
  { kode: 'CPL4', prodiKode: 'IF', deskripsi: 'Mampu menguasai konsep algoritma, struktur data, dan pemrograman', kategori: 'pengetahuan' },
  { kode: 'CPL5', prodiKode: 'IF', deskripsi: 'Mampu merancang dan mengimplementasikan jaringan komputer', kategori: 'keterampilan_khusus' },
  { kode: 'CPL6', prodiKode: 'IF', deskripsi: 'Mampu mengembangkan aplikasi web dan mobile', kategori: 'keterampilan_khusus' },
  { kode: 'CPL7', prodiKode: 'IF', deskripsi: 'Mampu menganalisis keamanan sistem informasi', kategori: 'keterampilan_khusus' },
  { kode: 'CPL8', prodiKode: 'IF', deskripsi: 'Mampu menerapkan kecerdasan buatan dan machine learning', kategori: 'keterampilan_khusus' },
];`;
