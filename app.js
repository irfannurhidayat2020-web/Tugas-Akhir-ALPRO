const $ = id => document.getElementById(id);
const pelanggan = [], kendaraan = [], transaksi = [];
const rupiah = n => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);
document.querySelectorAll('.nav').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.nav').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
  $(btn.dataset.page).classList.remove('hidden');
  $('page-title').textContent = btn.textContent.trim();
  refresh();
}));

$('form-pelanggan').addEventListener('submit', e => {
  e.preventDefault();
  pelanggan.push({ nama: $('nama').value.trim(), telepon: $('telepon').value.trim() });
  e.target.reset(); refresh(); alert('Data pelanggan berhasil ditambahkan.');
});
$('form-kendaraan').addEventListener('submit', e => {
  e.preventDefault();
  kendaraan.push({ pemilik: Number($('pemilik').value), nopol: $('nopol').value.trim().toUpperCase(), merek: $('merek').value.trim(), tipe: $('tipe').value.trim() });
  e.target.reset(); refresh(); alert('Data kendaraan berhasil ditambahkan.');
});
$('form-transaksi').addEventListener('submit', e => {
  e.preventDefault();
  if (!kendaraan.length) { alert('Tambahkan data kendaraan terlebih dahulu.'); return; }
  const idx = Number($('kendaraan-pilih').value);
  const jenis = Number($('layanan').value);
  const sparepart = Math.max(0, Number($('sparepart').value) || 0);
  // Perhitungan biaya dilakukan langsung dengan JavaScript.
  // Tarif disesuaikan dengan logika pada servis.c.
  const tarifLayanan = {
    1: 75000,   // Servis ringan
    2: 50000,   // Ganti oli
    3: 100000,  // Servis rem
    4: 250000   // Servis lengkap
  };
  const total = (tarifLayanan[jenis] || 0) + sparepart;
  const layanan = ['', 'Servis ringan', 'Ganti oli', 'Servis rem', 'Servis lengkap'][jenis];
  const item = { tanggal: new Date().toLocaleString('id-ID'), kendaraan: kendaraan[idx].nopol + ' — ' + kendaraan[idx].merek + ' ' + kendaraan[idx].tipe, layanan, total };
  transaksi.push(item);
  $('hasil').classList.remove('hidden');
  $('hasil').textContent = `Transaksi tersimpan: ${layanan}. Total pembayaran ${rupiah(total)}.`;
  $('sparepart').value = 0; refresh();
});
function refresh() {
  $('tabel-pelanggan').innerHTML = pelanggan.map(p => `<tr><td>${esc(p.nama)}</td><td>${esc(p.telepon)}</td></tr>`).join('');
  $('tabel-kendaraan').innerHTML = kendaraan.map(k => `<tr><td>${esc(k.nopol)}</td><td>${esc(k.merek)} / ${esc(k.tipe)}</td><td>${esc(pelanggan[k.pemilik]?.nama || '-')}</td></tr>`).join('');
  $('pemilik').innerHTML = pelanggan.map((p, i) => `<option value="${i}">${esc(p.nama)}</option>`).join('');
  $('kendaraan-pilih').innerHTML = kendaraan.map((k, i) => `<option value="${i}">${esc(k.nopol)} — ${esc(k.merek)} ${esc(k.tipe)}</option>`).join('');
  $('tabel-riwayat').innerHTML = transaksi.map(t => `<tr><td>${esc(t.tanggal)}</td><td>${esc(t.kendaraan)}</td><td>${esc(t.layanan)}</td><td>${rupiah(t.total)}</td></tr>`).join('');
  const total = transaksi.reduce((sum, t) => sum + t.total, 0);
  $('stat-pelanggan').textContent = pelanggan.length;
  $('stat-kendaraan').textContent = kendaraan.length;
  $('stat-transaksi').textContent = transaksi.length;
  $('stat-pendapatan').textContent = rupiah(total);
  $('laporan-total').textContent = rupiah(total);
}
function esc(value) { return String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
refresh();
