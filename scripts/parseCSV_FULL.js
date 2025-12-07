// Parse CSV dan ambil SEMUA nilai (bukan sample 5000)
const fs = require('fs');
const path = require('path');

console.log('🚀 Parsing FT.csv - MENGAMBIL SEMUA DATA NILAI\n');
console.log('⚠️  Ini akan memakan waktu beberapa menit...\n');

const csvPath = path.join(__dirname, '../Data-Example/FT.csv');

if (!fs.existsSync(csvPath)) {
  console.error('❌ File FT.csv tidak ditemukan!');
  console.error('   Path:', csvPath);
  process.exit(1);
}

const content = fs.readFileSync(csvPath, 'utf-8');
const lines = content.split('\n');

console.log(`📊 Total baris di FT.csv: ${lines.length.toLocaleString()}`);

// Parse header
const header = lines[0].split(',').map(h => h.trim());
console.log(`📋 Kolom: ${header.join(', ')}\n`);

// Mapping prodi code dari FT.csv ke sistem
const prodiMapping = {
  '20201': 'TEL',  // Teknik Elektro
  '22202': 'TPG',  // Teknik Pengairan
  '23201': 'ARS',  // Arsitektur
  '35201': 'PWK',  // Perencanaan Wilayah Kota
  '55202': 'IF'    // Informatika
};

const prodiNames = {
  'TEL': 'Teknik Elektro',
  'TPG': 'Teknik Pengairan',
  'ARS': 'Arsitektur',
  'PWK': 'Perencanaan Wilayah dan Kota',
  'IF': 'Informatika'
};

console.log('🔄 Processing data...');

const mahasiswaMap = new Map();
const mataKuliahMap = new Map();
const nilaiData = [];

let validCount = 0;
let skipCount = 0;

for (let i = 1; i < lines.length; i++) {
  if (i % 50000 === 0) {
    console.log(`   Progress: ${i.toLocaleString()} / ${lines.length.toLocaleString()} (${((i/lines.length)*100).toFixed(1)}%)`);
  }
  
  const line = lines[i].trim();
  if (!line) continue;
  
  // CSV format: kode_prodi,nama_prodi,ankatan,nim,nama,periode_krs,kode_matakuliah,nama_matakuliah,sks,kode_nilai,penilaian,status_nilai
  const cols = line.split(',');
  if (cols.length < 12) continue;
  
  const status = cols[11]?.trim();
  if (status !== 'Y') {
    skipCount++;
    continue;
  }
  
  const prodiCode = cols[0]?.trim();
  const prodiKode = prodiMapping[prodiCode];
  if (!prodiKode) {
    skipCount++;
    continue;
  }
  
  const nim = cols[3]?.trim();
  const nama = cols[4]?.trim();
  const mkKode = cols[6]?.trim();
  const mkNama = cols[7]?.trim();
  const sksStr = cols[8]?.trim();
  const kodeNilai = cols[9]?.trim();
  const penilaian = cols[10]?.trim();
  const periodeKRS = cols[5]?.trim();
  
  if (!nim || !nama || !mkKode || !mkNama || !kodeNilai) {
    skipCount++;
    continue;
  }
  
  // Convert huruf to angka
  const nilaiAngkaMap = {
    'A': 90, 'A-': 85,
    'B+': 80, 'B': 75, 'B-': 70,
    'C+': 65, 'C': 60, 'C-': 55,
    'D': 50, 'E': 40
  };
  const nilaiAkhir = nilaiAngkaMap[kodeNilai] || 0;
  
  if (nilaiAkhir === 0) {
    skipCount++;
    continue;
  }
  
  // Extract angkatan from NIM - 2 digit TERAKHIR adalah tahun angkatan
  // Contoh: 105821101318 -> 18 -> 2018
  //         105831102716 -> 16 -> 2016
  const angkatanMatch = nim.match(/(\d{2})$/);
  let angkatan = 2020;
  if (angkatanMatch) {
    const tahunAkhir = parseInt(angkatanMatch[1]);
    // Jika >= 90, berarti 19xx (misal 95 = 1995)
    // Jika < 90, berarti 20xx (misal 18 = 2018)
    angkatan = tahunAkhir >= 90 ? 1900 + tahunAkhir : 2000 + tahunAkhir;
  }
  
  // Calculate semester aktif (estimasi)
  const currentYear = 2024;
  const yearsSinceEntry = currentYear - angkatan;
  const semesterAktif = Math.min(8, Math.max(1, yearsSinceEntry * 2));
  
  // Add mahasiswa
  if (!mahasiswaMap.has(nim)) {
    mahasiswaMap.set(nim, {
      id: nim,
      npm: nim,
      nama: nama,
      prodiKode: prodiKode,
      angkatan: angkatan.toString(),
      semesterAktif: semesterAktif
    });
  }
  
  // Add mata kuliah (extract semester from periode_krs)
  const sks = parseInt(sksStr) || 3;
  const periodeMatch = periodeKRS?.match(/(\d{4})(\d)/);
  let semesterKe = 1;
  if (periodeMatch) {
    const tahun = parseInt(periodeMatch[1]);
    const ganjilGenap = parseInt(periodeMatch[2]);
    const semesterSinceEntry = ((tahun - angkatan) * 2) + (ganjilGenap === 1 ? 1 : 2);
    semesterKe = Math.max(1, Math.min(8, semesterSinceEntry));
  }
  
  if (!mataKuliahMap.has(mkKode)) {
    mataKuliahMap.set(mkKode, {
      kode: mkKode,
      nama: mkNama,
      sks: sks,
      semester: semesterKe,
      prodiKode: prodiKode
    });
  }
  
  // Add nilai
  const tahunAjaran = periodeMatch ? `${periodeMatch[1]}/${parseInt(periodeMatch[1])+1}` : '2023/2024';
  
  nilaiData.push({
    id: `N-${nim}-${mkKode}-${periodeKRS}`,
    mahasiswaId: nim,
    mkKode: mkKode,
    semester: semesterKe,
    nilaiAkhir: nilaiAkhir,
    nilaiHuruf: kodeNilai,
    tahunAjaran: tahunAjaran
  });
  
  validCount++;
}

console.log(`\n✅ Processing selesai!`);
console.log(`   Valid records: ${validCount.toLocaleString()}`);
console.log(`   Skipped: ${skipCount.toLocaleString()}\n`);

// Convert to arrays
const mahasiswaArray = Array.from(mahasiswaMap.values());
const mataKuliahArray = Array.from(mataKuliahMap.values());

// Statistics by prodi
const statsByProdi = [];
Object.keys(prodiMapping).forEach(code => {
  const prodiKode = prodiMapping[code];
  const mhsCount = mahasiswaArray.filter(m => m.prodiKode === prodiKode).length;
  const mkCount = mataKuliahArray.filter(mk => mk.prodiKode === prodiKode).length;
  const nilaiCount = nilaiData.filter(n => {
    const mhs = mahasiswaMap.get(n.mahasiswaId);
    return mhs && mhs.prodiKode === prodiKode;
  }).length;
  
  statsByProdi.push({
    kode: prodiKode,
    nama: prodiNames[prodiKode],
    mahasiswa: mhsCount,
    mataKuliah: mkCount,
    nilai: nilaiCount
  });
});

console.log('📊 Statistics by Prodi:');
statsByProdi.forEach(p => {
  console.log(`   ${p.nama}:`);
  console.log(`      Mahasiswa: ${p.mahasiswa.toLocaleString()}`);
  console.log(`      Mata Kuliah: ${p.mataKuliah.toLocaleString()}`);
  console.log(`      Nilai: ${p.nilai.toLocaleString()}`);
});

// Create output object
const output = {
  prodi: Object.keys(prodiMapping).map(code => ({
    kodeAsli: code,
    kodeSistem: prodiMapping[code],
    nama: prodiNames[prodiMapping[code]]
  })),
  mahasiswa: mahasiswaArray,
  mataKuliah: mataKuliahArray,
  nilai: nilaiData,
  statistics: {
    totalRecords: validCount,
    totalMahasiswa: mahasiswaArray.length,
    totalMataKuliah: mataKuliahArray.length,
    totalNilai: nilaiData.length,
    byProdi: statsByProdi
  }
};

// Save to file
const outputPath = path.join(__dirname, '../src/data/parsedData.json');
console.log(`\n💾 Saving to ${outputPath}...`);

fs.writeFileSync(outputPath, JSON.stringify(output, null, 2));

const fileSizeMB = (fs.statSync(outputPath).size / (1024 * 1024)).toFixed(2);
console.log(`✅ File saved! Size: ${fileSizeMB} MB`);

console.log(`\n🎉 SUKSES!`);
console.log(`   Total Mahasiswa: ${output.statistics.totalMahasiswa.toLocaleString()}`);
console.log(`   Total Mata Kuliah: ${output.statistics.totalMataKuliah.toLocaleString()}`);
console.log(`   Total Nilai: ${output.statistics.totalNilai.toLocaleString()}`);
console.log(`\n✨ Data siap untuk di-generate ke mockData.ts!\n`);
