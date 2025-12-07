// Test runner untuk verifikasi fungsi dataIntegration di browser
// Copy-paste ke browser console untuk debug

console.log('🧪 Testing Data Integration Functions in Browser\n');

// Import functions (akan diload dari module yang sudah ada)
import { 
  hitungNilaiCPLPerSemesterIntegrated, 
  getIntegratedNilaiByMahasiswa,
  getIntegratedMahasiswaList 
} from '@/utils/dataIntegration';

// Test 1: Get mahasiswa list
console.log('📝 Test 1: Get Mahasiswa List');
const mahasiswaIF = getIntegratedMahasiswaList('IF');
console.log(`Found ${mahasiswaIF.length} mahasiswa in Informatika`);
console.log('Sample:', mahasiswaIF.slice(0, 3));

// Find ABD. RAHMAN WAHID
const abdRahman = mahasiswaIF.find(m => m.npm === '105841116522');
console.log('\n👤 ABD. RAHMAN WAHID:', abdRahman);

if (abdRahman) {
  // Test 2: Get nilai
  console.log('\n📊 Test 2: Get Nilai');
  const nilaiMhs = getIntegratedNilaiByMahasiswa(abdRahman.id);
  console.log(`Total nilai: ${nilaiMhs.length}`);
  
  // Group by semester
  const bySem = {};
  nilaiMhs.forEach(n => {
    if (!bySem[n.semester]) bySem[n.semester] = [];
    bySem[n.semester].push(n);
  });
  
  console.log('Per semester:');
  Object.keys(bySem).sort().forEach(sem => {
    console.log(`  Semester ${sem}: ${bySem[sem].length} nilai`);
  });
  
  // Test 3: Calculate CPL per semester
  console.log('\n📈 Test 3: Calculate CPL');
  for (let sem = 1; sem <= 6; sem++) {
    const cplScores = hitungNilaiCPLPerSemesterIntegrated(abdRahman.id, sem, 'IF');
    console.log(`\nSemester ${sem}:`);
    if (cplScores.length > 0) {
      cplScores.forEach(cpl => {
        console.log(`  ${cpl.cplKode}: ${cpl.nilai.toFixed(2)} (${cpl.jumlahMK} MK)`);
      });
    } else {
      console.log('  No CPL calculated');
    }
  }
}

console.log('\n✅ Testing complete!');
