// Generate mockData.ts dengan 5 mahasiswa terlengkap per prodi
const fs = require('fs');
const path = require('path');

console.log('🔄 Generating LIGHT mockData.ts - 5 mahasiswa terlengkap per prodi\n');

const parsedDataPath = path.join(__dirname, '../src/data/parsedData.json');
const parsedData = JSON.parse(fs.readFileSync(parsedDataPath, 'utf-8'));

console.log('📊 Full Data Statistics:');
console.log(`   Total Mahasiswa: ${parsedData.mahasiswa.length}`);
console.log(`   Total Mata Kuliah: ${parsedData.mataKuliah.length}`);
console.log(`   Total Nilai: ${parsedData.nilai.length}\n`);

// Group nilai by mahasiswa
const nilaiByMahasiswa = {};
parsedData.nilai.forEach(n => {
  if (!nilaiByMahasiswa[n.mahasiswaId]) {
    nilaiByMahasiswa[n.mahasiswaId] = [];
  }
  nilaiByMahasiswa[n.mahasiswaId].push(n);
});

// Get mahasiswa dengan nilai lengkap semester 1-8 per prodi
const selectedMahasiswa = new Set();
const selectedNilai = [];

['TEL', 'TPG', 'ARS', 'PWK', 'IF'].forEach(prodiKode => {
  const mhsProdi = parsedData.mahasiswa.filter(m => m.prodiKode === prodiKode);
  
  // Filter mahasiswa yang punya nilai di SEMUA semester 1-8
  const mhsWithStats = mhsProdi.map(m => {
    const nilai = nilaiByMahasiswa[m.id] || [];
    const semesters = new Set(nilai.map(n => n.semester));
    
    // Hitung nilai per semester
    const nilaiPerSemester = {};
    for (let sem = 1; sem <= 8; sem++) {
      nilaiPerSemester[sem] = nilai.filter(n => n.semester === sem).length;
    }
    
    return {
      ...m,
      totalNilai: nilai.length,
      totalSemester: semesters.size,
      nilai: nilai,
      nilaiPerSemester: nilaiPerSemester,
      hasAllSemesters: semesters.size === 8 && 
                       [1,2,3,4,5,6,7,8].every(s => nilaiPerSemester[s] > 0)
    };
  }).filter(m => m.totalNilai > 0);
  
  // Prioritas 1: Mahasiswa dengan 8 semester lengkap
  const withAllSemesters = mhsWithStats.filter(m => m.hasAllSemesters)
    .sort((a, b) => b.totalNilai - a.totalNilai);
  
  // Prioritas 2: Mahasiswa dengan semester terbanyak
  const others = mhsWithStats.filter(m => !m.hasAllSemesters)
    .sort((a, b) => {
      if (b.totalSemester !== a.totalSemester) return b.totalSemester - a.totalSemester;
      return b.totalNilai - a.totalNilai;
    });
  
  // Ambil 5 mahasiswa (prioritas yang punya 8 semester)
  const selected = [...withAllSemesters.slice(0, 5), ...others.slice(0, Math.max(0, 5 - withAllSemesters.length))];
  
  console.log(`\n📘 ${prodiKode} - Selected Mahasiswa (prioritas semester 1-8):`);
  selected.forEach((m, idx) => {
    const semList = Array.from({length: 8}, (_, i) => i + 1)
      .filter(s => m.nilaiPerSemester[s] > 0)
      .join(',');
    const marker = m.hasAllSemesters ? '✅' : '⚠️';
    const angkatan = m.angkatan || 'N/A';
    console.log(`   ${idx + 1}. ${marker} ${m.npm.padEnd(15)} ${m.nama.substring(0, 25).padEnd(25)} [${angkatan}] - ${m.totalNilai} nilai [Sem: ${semList}]`);
    selectedMahasiswa.add(m.id);
    selectedNilai.push(...m.nilai);
  });
  
  const fullCount = selected.filter(m => m.hasAllSemesters).length;
  console.log(`      Total dengan 8 semester lengkap: ${fullCount}/5`);
});

// Filter mahasiswa
const filteredMahasiswa = parsedData.mahasiswa.filter(m => selectedMahasiswa.has(m.id));

// Get unique MK codes from selected nilai
const selectedMKCodes = new Set(selectedNilai.map(n => n.mkKode));
const filteredMK = parsedData.mataKuliah.filter(mk => selectedMKCodes.has(mk.kode));

console.log(`\n📊 Light Data Statistics:`);
console.log(`   Selected Mahasiswa: ${filteredMahasiswa.length} (${((filteredMahasiswa.length / parsedData.mahasiswa.length) * 100).toFixed(2)}%)`);
console.log(`   Selected MK: ${filteredMK.length} (${((filteredMK.length / parsedData.mataKuliah.length) * 100).toFixed(2)}%)`);
console.log(`   Selected Nilai: ${selectedNilai.length} (${((selectedNilai.length / parsedData.nilai.length) * 100).toFixed(2)}%)`);

// Generate mockData.ts
let content = `// ===== GENERATED FROM REAL DATA (FT.csv) - LIGHT VERSION =====
// Auto-generated on ${new Date().toISOString()}
// 5 Mahasiswa terlengkap per prodi untuk analisis sistem
// Total: ${filteredMahasiswa.length} Mahasiswa, ${filteredMK.length} Mata Kuliah, ${selectedNilai.length} Nilai

// ===== PRODI (PROGRAM STUDI) =====
export interface Prodi {
  kode: string;
  nama: string;
  fakultas: string;
  kaprodi: string;
}

export const prodiData: Prodi[] = [
  { kode: 'TEL', nama: 'Teknik Elektro', fakultas: 'Teknik', kaprodi: 'Dr. Ir. Eka Elektro, M.T' },
  { kode: 'TPG', nama: 'Teknik Pengairan', fakultas: 'Teknik', kaprodi: 'Dr. Ir. Budi Pengairan, M.T' },
  { kode: 'ARS', nama: 'Arsitektur', fakultas: 'Teknik', kaprodi: 'Dr. Ahmad Arsitektur, M.Arch' },
  { kode: 'PWK', nama: 'Perencanaan Wilayah dan Kota', fakultas: 'Teknik', kaprodi: 'Dr. Ir. Citra PWK, M.T' },
  { kode: 'IF', nama: 'Informatika', fakultas: 'Teknik', kaprodi: 'Dr. Dedi Informatika, M.Kom' },
];

// ===== DATA MAHASISWA =====
export interface Mahasiswa {
  id: string;
  npm: string;
  nama: string;
  prodiKode: string;
  angkatan: string;
  semesterAktif: number;
}

export const mahasiswaData: Mahasiswa[] = [\n`;

// Add selected mahasiswa
filteredMahasiswa.forEach((mhs, idx) => {
  content += `  { id: '${mhs.id}', npm: '${mhs.npm}', nama: '${mhs.nama.replace(/'/g, "\\'")}', prodiKode: '${mhs.prodiKode}', angkatan: '${mhs.angkatan}', semesterAktif: ${mhs.semesterAktif} }`;
  if (idx < filteredMahasiswa.length - 1) content += ',';
  content += '\n';
});

content += `];\n\n`;

// Add MK with CPL mapping
content += `// ===== MATA KULIAH =====
export interface MataKuliah {
  kode: string;
  nama: string;
  sks: number;
  semester: number;
  prodiKode: string;
  cplTerkait: string[];
}

export const mataKuliahData: MataKuliah[] = [\n`;

filteredMK.forEach((mk, idx) => {
  const nama = mk.nama.toUpperCase();
  let cplTerkait = [];
  
  // Smart CPL mapping
  if (nama.includes('AGAMA') || nama.includes('AIK') || nama.includes('ISLAM') || nama.includes('PANCASILA') || nama.includes('ETIKA')) {
    cplTerkait = ['CPL1'];
  } else if (nama.includes('ALGORITMA') || nama.includes('PEMROGRAMAN') || nama.includes('STRUKTUR DATA')) {
    cplTerkait = ['CPL2', 'CPL4'];
  } else if (nama.includes('BASIS DATA') || nama.includes('DATABASE')) {
    cplTerkait = ['CPL3', 'CPL4'];
  } else if (nama.includes('JARINGAN') || nama.includes('NETWORK') || nama.includes('SISTEM OPERASI')) {
    cplTerkait = ['CPL5'];
  } else if (nama.includes('WEB') || nama.includes('MOBILE') || nama.includes('APLIKASI')) {
    cplTerkait = ['CPL6'];
  } else if (nama.includes('KEAMANAN') || nama.includes('SECURITY')) {
    cplTerkait = ['CPL7'];
  } else if (nama.includes('KECERDASAN BUATAN') || nama.includes('AI') || nama.includes('MACHINE LEARNING')) {
    cplTerkait = ['CPL8'];
  } else if (nama.includes('MATEMATIKA') || nama.includes('STATISTIKA')) {
    cplTerkait = ['CPL4'];
  } else if (nama.includes('REKAYASA') || nama.includes('RPL') || nama.includes('SOFTWARE')) {
    cplTerkait = ['CPL2', 'CPL3'];
  } else if (nama.includes('GRAFIK') || nama.includes('CITRA') || nama.includes('IMAGE')) {
    cplTerkait = ['CPL6', 'CPL8'];
  } else if (nama.includes('BAHASA') || nama.includes('ENGLISH') || nama.includes('INDONESIA')) {
    cplTerkait = ['CPL1', 'CPL8'];
  } else if (nama.includes('MANAJEMEN') || nama.includes('PROYEK')) {
    cplTerkait = ['CPL2', 'CPL4'];
  } else if (nama.includes('FISIKA') || nama.includes('KIMIA')) {
    cplTerkait = ['CPL4'];
  } else if (nama.includes('STRUKTUR') || nama.includes('KONSTRUKSI') || nama.includes('BETON')) {
    cplTerkait = ['CPL3', 'CPL6'];
  } else if (nama.includes('GAMBAR') || nama.includes('TEKNIK') || nama.includes('ARSITEKTUR')) {
    cplTerkait = ['CPL2', 'CPL5'];
  } else if (nama.includes('UTILITAS') || nama.includes('MEKANIKAL') || nama.includes('ELEKTRIKAL')) {
    cplTerkait = ['CPL7'];
  } else if (nama.includes('PERANCANGAN') || nama.includes('DESAIN') || nama.includes('RANCANG')) {
    cplTerkait = ['CPL2', 'CPL5'];
  } else if (nama.includes('MEKANIKA') || nama.includes('HIDROLIKA') || nama.includes('HIDROLOGI')) {
    cplTerkait = ['CPL3', 'CPL4'];
  } else if (nama.includes('IRIGASI') || nama.includes('DRAINASE') || nama.includes('AIR')) {
    cplTerkait = ['CPL2', 'CPL6'];
  } else if (nama.includes('GEODESI') || nama.includes('SURVEY') || nama.includes('PEMETAAN')) {
    cplTerkait = ['CPL5'];
  } else if (nama.includes('LINGKUNGAN') || nama.includes('SANITASI')) {
    cplTerkait = ['CPL7'];
  } else if (nama.includes('TRANSPORTASI') || nama.includes('LALU LINTAS')) {
    cplTerkait = ['CPL6'];
  } else if (nama.includes('WILAYAH') || nama.includes('KOTA') || nama.includes('PERENCANAAN')) {
    cplTerkait = ['CPL2', 'CPL3'];
  } else if (nama.includes('GIS') || nama.includes('GEOGRAFI')) {
    cplTerkait = ['CPL5'];
  } else if (nama.includes('EKONOMI') || nama.includes('SOSIAL')) {
    cplTerkait = ['CPL4', 'CPL7'];
  } else if (nama.includes('RANGKAIAN') || nama.includes('ELEKTRONIKA') || nama.includes('LISTRIK')) {
    cplTerkait = ['CPL3', 'CPL4'];
  } else if (nama.includes('TENAGA') || nama.includes('ENERGI') || nama.includes('DAYA')) {
    cplTerkait = ['CPL2', 'CPL3'];
  } else if (nama.includes('KONTROL') || nama.includes('OTOMASI') || nama.includes('SISTEM')) {
    cplTerkait = ['CPL3', 'CPL5'];
  } else if (nama.includes('TELEKOMUNIKASI') || nama.includes('SINYAL')) {
    cplTerkait = ['CPL6'];
  } else if (nama.includes('EMBEDDED') || nama.includes('MIKROPROSESOR') || nama.includes('MIKROKONTROLER')) {
    cplTerkait = ['CPL7'];
  } else {
    cplTerkait = ['CPL2', 'CPL4'];
  }
  
  content += `  { kode: '${mk.kode}', nama: '${mk.nama.replace(/'/g, "\\'")}', sks: ${mk.sks}, semester: ${mk.semester}, prodiKode: '${mk.prodiKode}', cplTerkait: ${JSON.stringify(cplTerkait)} }`;
  if (idx < filteredMK.length - 1) content += ',';
  content += '\n';
});

content += `];\n\n`;

// Add CPL data from template (using require to get only the exported string)
const cplTemplate = require('./cplTemplate.js');
content += '\n' + cplTemplate + '\n';

// Add CPMK (empty for now)
content += `\n// ===== CPMK (CAPAIAN PEMBELAJARAN MATA KULIAH) =====
export interface CPMK {
  kode: string;
  mkKode: string;
  deskripsi: string;
  bobot: number;
}

export const cpmkData: CPMK[] = [];\n\n`;

// Add CPMK to CPL mapping (empty)
content += `// ===== MAPPING CPMK KE CPL =====
export interface CPMKtoCPLMapping {
  cpmkKode: string;
  cplKode: string;
  bobot: number;
}

export const cpmkToCplMapping: CPMKtoCPLMapping[] = [];\n\n`;

// Add Nilai data
content += `// ===== DATA NILAI MAHASISWA =====
export interface Nilai {
  id: string;
  mahasiswaId: string;
  mkKode: string;
  semester: number;
  nilaiAkhir: number;
  nilaiHuruf: string;
  tahunAjaran: string;
}

export const nilaiData: Nilai[] = [\n`;

selectedNilai.forEach((nilai, idx) => {
  content += `  { id: '${nilai.id}', mahasiswaId: '${nilai.mahasiswaId}', mkKode: '${nilai.mkKode}', semester: ${nilai.semester}, nilaiAkhir: ${nilai.nilaiAkhir}, nilaiHuruf: '${nilai.nilaiHuruf}', tahunAjaran: '${nilai.tahunAjaran}' }`;
  if (idx < selectedNilai.length - 1) content += ',';
  content += '\n';
});

content += `];\n`;

// Write file
const outputPath = path.join(__dirname, '../src/data/mockData.ts');
const backupPath = path.join(__dirname, '../src/data/mockData.ts.backup-full');

if (fs.existsSync(outputPath)) {
  fs.copyFileSync(outputPath, backupPath);
  console.log('\n✅ Full mockData.ts backed up to mockData.ts.backup-full');
}

fs.writeFileSync(outputPath, content);

const fileSizeMB = (fs.statSync(outputPath).size / (1024 * 1024)).toFixed(2);
console.log(`\n✅ File saved! Size: ${fileSizeMB} MB`);

console.log(`\n🎉 SUCCESS! Light mockData.ts generated!\n`);
console.log('📊 Summary:');
console.log(`   ✅ ${filteredMahasiswa.length} Mahasiswa (5 terlengkap per prodi)`);
console.log(`   ✅ ${filteredMK.length} Mata Kuliah`);
console.log(`   ✅ ${selectedNilai.length} Data Nilai`);
console.log('\n✨ Sistem CPL siap untuk analisis!\n');
