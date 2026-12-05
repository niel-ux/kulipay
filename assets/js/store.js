/* =========================================================
   KuliPay — store.js
   Dua sumber data: "contoh" (mengikuti laporan) dan "kosong"
   (data milik pengguna). Dipakai bersama aplikasi pekerja dan
   pemberi kerja, dengan sinkronisasi antar-tab.
   ========================================================= */
(function (global) {
  'use strict';

  var KEY = 'kulipay.v1';
  var CHANNEL = 'kulipay-sync';

  function isObj(v) {
    return !!v && typeof v === 'object' && !Array.isArray(v);
  }

  function merge(target, source) {
    if (!isObj(source)) return target;
    Object.keys(source).forEach(function (k) {
      var sv = source[k];
      var tv = target[k];
      if (Array.isArray(sv)) {
        target[k] = sv;
      } else if (isObj(sv) && isObj(tv)) {
        merge(tv, sv);
      } else if (sv !== undefined) {
        target[k] = sv;
      }
    });
    return target;
  }

  function normHp(v) {
    var d = String(v == null ? '' : v).replace(/\D/g, '');
    if (d.indexOf('62') === 0) d = '0' + d.slice(2);
    return d;
  }

  function fmtTanggal(d) {
    return d.getDate() + ' ' + d.toLocaleDateString('id-ID', { month: 'short' });
  }

  function awalPekanIni() {
    var d = new Date();
    d.setHours(0, 0, 0, 0);
    var hari = d.getDay(); // 0 = Minggu
    d.setDate(d.getDate() + (hari === 0 ? -6 : 1 - hari));
    return d;
  }

  function buatPekan(mulai) {
    var NAMA = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
    var SINGKAT = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
    var hasil = [];
    for (var i = 0; i < 7; i++) {
      var d = new Date(mulai);
      d.setDate(mulai.getDate() + i);
      hasil.push({
        hari: NAMA[i],
        singkat: SINGKAT[i],
        tanggal: fmtTanggal(d),
        iso: d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' +
          String(d.getDate()).padStart(2, '0')
      });
    }
    return hasil;
  }

  /* Pekan 7–13 November 2026, sesuai tangkapan layar laporan. */
  var PEKAN_CONTOH = [
    { hari: 'Sabtu', singkat: 'Sab', tanggal: '7 Nov', iso: '2026-11-07' },
    { hari: 'Minggu', singkat: 'Min', tanggal: '8 Nov', iso: '2026-11-08' },
    { hari: 'Senin', singkat: 'Sen', tanggal: '9 Nov', iso: '2026-11-09' },
    { hari: 'Selasa', singkat: 'Sel', tanggal: '10 Nov', iso: '2026-11-10' },
    { hari: 'Rabu', singkat: 'Rab', tanggal: '11 Nov', iso: '2026-11-11' },
    { hari: 'Kamis', singkat: 'Kam', tanggal: '12 Nov', iso: '2026-11-12' },
    { hari: 'Jumat', singkat: 'Jum', tanggal: '13 Nov', iso: '2026-11-13' }
  ];

  function stateContoh() {
    return {
      versi: 2,
      mode: 'contoh',
      pekan: PEKAN_CONTOH.slice(),
      pengaturan: { teksBesar: false, bacakanOtomatis: false },
      pekerja: {
        masuk: true,
        terdaftar: true,
        nama: 'Pak Slamet',
        panggilan: '',
        hp: '0812 3456 7890',
        saldo: 486000,
        tarifHarian: 90000,
        upahHariIni: 90000,
        jadwal: [
          { hari: 'Sabtu', tanggal: '7 Nov', kerja: true },
          { hari: 'Minggu', tanggal: '8 Nov', kerja: true },
          { hari: 'Senin', tanggal: '9 Nov', kerja: true },
          { hari: 'Selasa', tanggal: '10 Nov', kerja: true },
          { hari: 'Rabu', tanggal: '11 Nov', kerja: true },
          { hari: 'Kamis', tanggal: '12 Nov', kerja: true },
          { hari: 'Jumat', tanggal: '13 Nov', kerja: false }
        ],
        upah: {
          nominal: 540000,
          dari: 'Pak Dedi',
          hari: 6,
          tarif: 90000,
          status: 'menunggu-bayar', // belum | menunggu-bayar | dibayar | terkonfirmasi | perlu-dicek
          alasan: '',
          dibayarPada: '',
          diterimaPada: '',
          metode: '',
          catatan: '',
          dibayarTotal: 0,
          selisih: null,
          ref: ''
        },
        tabungan: {
          auto: true,
          persen: 10,
          targets: [
            { id: 'darurat', nama: 'Dana Darurat', target: 1500000, terkumpul: 450000 }
          ]
        },
        pengaduan: [],
        transaksi: [
          { tipe: 'masuk', judul: 'Upah pekan lalu', nominal: 540000, tanggal: '6 Nov', iso: '2026-11-06T09:00:00.000Z', ref: 'KP-26080601' },
          { tipe: 'keluar', judul: 'Sisihkan ke Dana Darurat', nominal: 54000, tanggal: '6 Nov', iso: '2026-11-06T09:05:00.000Z', ref: 'KP-26080602' }
        ]
      },
      pemberi: {
        masuk: true,
        terdaftar: true,
        nama: 'Pak Dedi',
        usaha: 'Renovasi',
        hp: '0813 2211 4455',
        saldo: 2650000,
        modalAwal: 0,
        tarifHarian: 90000,
        pekerja: [
          { id: 'slamet', nama: 'Pak Slamet', hp: '0812 3456 7890', tarif: 90000, hari: [true, true, true, true, true, true, false], dibayar: false, diterima: false, selisih: null },
          { id: 'joko', nama: 'Pak Joko', hp: '0812 1111 2222', tarif: 90000, hari: [true, true, true, true, true, true, false], dibayar: false, diterima: false, selisih: null },
          { id: 'rudi', nama: 'Pak Rudi', hp: '0812 3333 4444', tarif: 90000, hari: [true, true, true, true, true, true, false], dibayar: false, diterima: false, selisih: null }
        ],
        pembukuan: {
          pendapatanDasar: 4500000,
          bahanDasar: 1850000,
          items: []
        },
        tabungan: {
          auto: false,
          persen: 5,
          targets: [
            { id: 'usaha', nama: 'Cadangan Usaha', target: 5000000, terkumpul: 1200000 }
          ]
        },
        pengaduan: [],
        transaksi: [
          { tipe: 'masuk', judul: 'Termin proyek renovasi', nominal: 4500000, tanggal: '4 Nov', iso: '2026-11-04T09:00:00.000Z', ref: 'KP-26110401' },
          { tipe: 'masuk', judul: 'Pelunasan plafon', nominal: 1620000, tanggal: '2 Nov', iso: '2026-11-02T09:00:00.000Z', ref: 'KP-26110202' },
          { tipe: 'keluar', judul: 'Beli bahan bangunan', nominal: 1850000, tanggal: '3 Nov', iso: '2026-11-03T09:00:00.000Z', ref: 'KP-26110303' },
          { tipe: 'keluar', judul: 'Bayar upah pekan lalu', nominal: 1620000, tanggal: '30 Okt', iso: '2026-10-30T10:00:00.000Z', ref: 'KP-26103004' }
        ]
      }
    };
  }

  function stateKosong() {
    var now = new Date();
    return {
      versi: 2,
      mode: 'kosong',
      pekan: buatPekan(awalPekanIni()),
      pengaturan: { teksBesar: false, bacakanOtomatis: false },
      pekerja: {
        masuk: false,
        terdaftar: false,
        nama: '',
        panggilan: '',
        hp: '',
        saldo: 0,
        tarifHarian: 0,
        upahHariIni: 0,
        jadwal: [],
        upah: {
          nominal: 0, dari: '', hari: 0, tarif: 0, status: 'belum', alasan: '',
          dibayarPada: '', diterimaPada: '', metode: '', catatan: '',
          dibayarTotal: 0, selisih: null, ref: ''
        },
        tabungan: { auto: true, persen: 10, targets: [] },
        pengaduan: [],
        transaksi: []
      },
      pemberi: {
        masuk: false,
        terdaftar: false,
        nama: '',
        usaha: '',
        hp: '',
        saldo: 3000000,
        modalAwal: 3000000,
        tarifHarian: 0,
        pekerja: [],
        pembukuan: { pendapatanDasar: 0, bahanDasar: 0, items: [] },
        tabungan: { auto: false, persen: 5, targets: [] },
        pengaduan: [],
        transaksi: [
          {
            id: 'txmodal',
            tipe: 'masuk',
            judul: 'Saldo awal',
            nominal: 3000000,
            tanggal: fmtTanggal(now),
            iso: now.toISOString(),
            ref: 'KP-MODAL',
            modal: true
          }
        ]
      }
    };
  }

  function baseState(mode) {
    return mode === 'kosong' ? stateKosong() : stateContoh();
  }

  var KP = {
    role: 'pekerja',
    state: null,

    load: function () {
      var saved = null;
      try {
        saved = JSON.parse(localStorage.getItem(KEY) || 'null');
      } catch (e) {
        saved = null;
        this.penyimpananGagal = true;
      }
      var mode = saved && saved.mode === 'contoh' ? 'contoh' : 'kosong';
      this.state = baseState(mode);
      if (isObj(saved)) merge(this.state, saved);
      return this.state;
    },

    penyimpananGagal: false,

    save: function () {
      try {
        localStorage.setItem(KEY, JSON.stringify(this.state));
        this.penyimpananGagal = false;
      } catch (e) {
        this.penyimpananGagal = true;
      }
      siarkan();
      return this.state;
    },

    reset: function (mode) {
      mode = mode || (this.state && this.state.mode) || 'kosong';
      this.state = baseState(mode);
      this.save();
      return this.state;
    },

    setMode: function (mode) {
      this.state = baseState(mode === 'kosong' ? 'kosong' : 'contoh');
      this.save();
      return this.state;
    },

    get mode() {
      return this.state.mode;
    },

    /* ---------- angka & format ---------- */
    rupiah: function (n) {
      n = Math.round(Number(n) || 0);
      return (n < 0 ? '−' : '') + 'Rp' + Math.abs(n).toLocaleString('id-ID');
    },

    angka: function (n) {
      return Math.round(Number(n) || 0).toLocaleString('id-ID');
    },

    persen: function (n) {
      return (Number(n) || 0).toFixed(1).replace('.', ',') + '%';
    },

    metodeLabel: function (m) {
      return {
        saldo: 'Saldo KuliPay',
        bank: 'Transfer bank',
        tunai: 'Tunai via agen'
      }[m] || 'Saldo KuliPay';
    },

    biayaMetode: function (m, jumlah) {
      jumlah = Math.max(0, Number(jumlah) || 0);
      if (m === 'bank') return 2500 * jumlah;
      if (m === 'tunai') return 2000 * jumlah;
      return 0;
    },

    tanggal: function (d) {
      return fmtTanggal(d ? new Date(d) : new Date());
    },

    labelTanggal: function (iso) {
      if (!iso) return '';
      var d = new Date(iso);
      if (isNaN(d.getTime())) return '';
      var now = new Date();
      var kemarin = new Date(now);
      kemarin.setDate(now.getDate() - 1);
      if (d.toDateString() === now.toDateString()) {
        return 'Hari ini, ' + d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
          .replace(':', '.');
      }
      if (d.toDateString() === kemarin.toDateString()) return 'Kemarin';
      return fmtTanggal(d);
    },

    waktu: function (iso) {
      if (!iso) return '';
      var d = new Date(iso);
      if (isNaN(d.getTime())) return '';
      return fmtTanggal(d) + ' · ' +
        d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }).replace(':', '.');
    },

    tiket: function (prefix) {
      return prefix + '-' + Math.floor(1000 + Math.random() * 9000);
    },

    /* ---------- pekan ---------- */
    pekan: function () {
      return this.state.pekan || [];
    },

    pekanLabel: function () {
      var p = this.pekan();
      if (!p.length) return '';
      var a = new Date(p[0].iso + 'T00:00:00');
      var b = new Date(p[p.length - 1].iso + 'T00:00:00');
      var ma = a.toLocaleDateString('id-ID', { month: 'long' });
      var mb = b.toLocaleDateString('id-ID', { month: 'long' });
      return 'Pekan ' + a.getDate() + (ma === mb ? '–' : ' ' + ma + '–') + b.getDate() + ' ' + mb;
    },

    /* ---------- pekerja & tautan nomor HP ---------- */
    normHp: normHp,

    pekerjaSaya: function () {
      var hp = normHp(this.state.pekerja.hp);
      if (!hp) return null;
      var list = this.state.pemberi.pekerja || [];
      for (var i = 0; i < list.length; i++) {
        if (normHp(list[i].hp) === hp) return list[i];
      }
      return null;
    },

    terhubung: function () {
      return !!this.pekerjaSaya();
    },

    tarifSaya: function () {
      var w = this.pekerjaSaya();
      if (w) return Number(w.tarif) || 0;
      return this.state.mode === 'contoh' ? Number(this.state.pekerja.tarifHarian) || 0 : 0;
    },

    jadwalSaya: function () {
      if (this.state.mode === 'contoh') return this.state.pekerja.jadwal;
      var w = this.pekerjaSaya();
      if (!w) return [];
      return this.pekan().map(function (d, i) {
        return { hari: d.hari, tanggal: d.tanggal, kerja: !!w.hari[i] };
      });
    },

    hariKerjaSaya: function () {
      return this.jadwalSaya().filter(function (d) { return d.kerja; }).length;
    },

    upahSaya: function () {
      if (this.state.mode === 'contoh') return this.state.pekerja.upah;

      var w = this.pekerjaSaya();
      var kosong = {
        nominal: 0, hari: 0, tarif: 0, dari: '', status: 'belum', alasan: '',
        dibayarPada: '', diterimaPada: '', metode: '', catatan: '', dibayarTotal: 0, selisih: null
      };
      if (!w) return kosong;

      var hari = this.hariKerja(w);
      var tarif = Number(w.tarif) || 0;
      var nominal = hari * tarif;
      var dari = this.state.pemberi.nama || 'pemberi kerja';
      var info = {
        nominal: nominal, hari: hari, tarif: tarif, dari: dari,
        dibayarPada: w.dibayarPada || '',
        diterimaPada: w.diterimaPada || '',
        metode: w.metode || '',
        catatan: w.catatan || '',
        dibayarTotal: Number(w.dibayarTotal) || 0,
        selisih: w.selisih || null,
        ref: w.ref || ''
      };

      if (w.selisih) {
        info.status = 'perlu-dicek';
        info.alasan = w.selisih.alasan;
        return info;
      }
      if (w.diterima) {
        info.status = 'terkonfirmasi';
        info.alasan = '';
        return info;
      }
      if (w.dibayar) {
        info.status = 'dibayar';
        info.alasan = '';
        return info;
      }
      if (hari > 0) {
        info.status = 'menunggu-bayar';
        info.alasan = '';
        return info;
      }
      return kosong;
    },

    /* ---------- pekerja: tabungan ---------- */
    tabunganUtama: function () {
      return this.state.pekerja.tabungan.targets[0];
    },

    totalTabungan: function () {
      return this.state.pekerja.tabungan.targets.reduce(function (s, t) {
        return s + (Number(t.terkumpul) || 0);
      }, 0);
    },

    /* ---------- pemberi kerja ---------- */
    hariKerja: function (w) {
      return (w.hari || []).filter(Boolean).length;
    },

    upahPekerja: function (w) {
      return this.hariKerja(w) * (Number(w.tarif) || 0);
    },

    hariKerjaTanggal: function (w) {
      return this.pekan().filter(function (d, i) {
        return !!(w.hari && w.hari[i]);
      }).map(function (d) {
        return d.hari + ' ' + d.tanggal;
      });
    },

    pekerjaDenganHp: function (hp, kecualiId) {
      var cari = normHp(hp);
      if (!cari) return null;
      var list = this.state.pemberi.pekerja || [];
      for (var i = 0; i < list.length; i++) {
        if (list[i].id !== kecualiId && normHp(list[i].hp) === cari) return list[i];
      }
      return null;
    },

    totalUpahPekan: function () {
      var self = this;
      return this.state.pemberi.pekerja.reduce(function (s, w) {
        return s + self.upahPekerja(w);
      }, 0);
    },

    pekerjaBelumDibayar: function () {
      return this.state.pemberi.pekerja.filter(function (w) { return !w.dibayar; });
    },

    pekerjaTerhubung: function () {
      var list = this.state.pemberi.pekerja || [];
      var hp = normHp(this.state.pekerja.hp);
      if (!hp) return 0;
      return list.filter(function (w) { return normHp(w.hp) === hp; }).length;
    },

    pembukuan: function () {
      var p = this.state.pemberi;
      var items = p.pembukuan.items || [];
      var sum = function (tipe) {
        return items.filter(function (i) { return i.tipe === tipe; })
          .reduce(function (s, i) { return s + (Number(i.nominal) || 0); }, 0);
      };
      var pendapatan = (Number(p.pembukuan.pendapatanDasar) || 0) + sum('penjualan');
      var bahan = (Number(p.pembukuan.bahanDasar) || 0) + sum('bahan');
      var lain = sum('lain');
      var upah = this.totalUpahPekan();
      var totalPengeluaran = bahan + upah + lain;
      var laba = pendapatan - totalPengeluaran;
      var margin = pendapatan > 0 ? (laba / pendapatan) * 100 : 0;
      return {
        pendapatan: pendapatan,
        bahan: bahan,
        upah: upah,
        lain: lain,
        totalPengeluaran: totalPengeluaran,
        laba: laba,
        margin: margin
      };
    },

    /* ---------- transaksi ---------- */
    catatTransaksi: function (role, tipe, judul, nominal, extra) {
      var now = new Date();
      var tx = {
        id: 'tx' + now.getTime() + Math.floor(Math.random() * 100),
        tipe: tipe,
        judul: judul,
        nominal: Number(nominal) || 0,
        tanggal: fmtTanggal(now),
        iso: now.toISOString(),
        ref: 'KP' + String(now.getTime()).slice(-8)
      };
      if (extra) {
        Object.keys(extra).forEach(function (k) { tx[k] = extra[k]; });
      }
      this.state[role].transaksi.unshift(tx);
      return tx;
    },

    riwayat: function (role) {
      return (this.state[role || this.role].transaksi || []).slice();
    }
  };

  Object.defineProperty(KP, 'data', {
    get: function () {
      return this.state[this.role];
    }
  });

  /* ---------- sinkronisasi antar-tab ---------- */
  var channel = null;
  try {
    if (typeof BroadcastChannel !== 'undefined') channel = new BroadcastChannel(CHANNEL);
  } catch (e) {
    channel = null;
  }

  function siarkan() {
    if (!channel) return;
    try {
      channel.postMessage({ type: 'save', at: Date.now() });
    } catch (e) {
      /* abaikan */
    }
  }

  function pasangSync() {
    var pending = false;

    function reloadKalauAman() {
      if (!pending) return;
      if (document.querySelector('.overlay.open')) return;
      var ae = document.activeElement;
      if (ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) return;
      pending = false;
      try {
        sessionStorage.setItem('kulipay.scroll', String(window.scrollY || 0));
      } catch (e) {
        /* abaikan */
      }
      window.location.reload();
    }

    function terima() {
      pending = true;
      setTimeout(reloadKalauAman, 60);
    }

    if (channel) {
      channel.addEventListener('message', function (e) {
        if (e.data && e.data.type === 'save') terima();
      });
    }
    window.addEventListener('storage', function (e) {
      if (e.key === KEY) terima();
    });
    window.setInterval(reloadKalauAman, 1200);
  }

  if (typeof document !== 'undefined') {
    if (document.body && document.body.dataset && document.body.dataset.role) {
      KP.role = document.body.dataset.role === 'pemberi' ? 'pemberi' : 'pekerja';
    } else {
      document.addEventListener('DOMContentLoaded', function () {
        if (document.body && document.body.dataset && document.body.dataset.role) {
          KP.role = document.body.dataset.role === 'pemberi' ? 'pemberi' : 'pekerja';
        }
      });
    }
  }

  KP.load();

  if (typeof document !== 'undefined') {
    pasangSync();

    /* Kembalikan posisi baca setelah sinkronisasi antar-tab. */
    document.addEventListener('DOMContentLoaded', function () {
      var y = null;
      try {
        y = sessionStorage.getItem('kulipay.scroll');
        sessionStorage.removeItem('kulipay.scroll');
      } catch (e) {
        y = null;
      }
      if (y !== null && Number(y) > 0) {
        window.scrollTo(0, Number(y));
      }
    });

    /* Jaga halaman aplikasi: kalau belum masuk, kembali ke pendaftaran. */
    var path = window.location.pathname;
    var dalamApp = /\/(pekerja|pemberi-kerja)\//.test(path);
    var halamanDaftar = /\/index\.html$/.test(path);
    if (dalamApp && !halamanDaftar && !KP.data.masuk) {
      window.location.replace('index.html');
    }
  }

  global.KP = KP;
})(window);
