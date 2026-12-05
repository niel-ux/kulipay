/* =========================================================
   KuliPay — page-agen.js
   Setor / tarik tunai di agen. Dipakai kedua aplikasi.
   ========================================================= */
(function () {
  'use strict';

  var p = KP.data;
  var content = document.getElementById('content');

  var AGENTS = [
    { nama: 'Warung Bu Tini', jarak: '200 m' },
    { nama: 'Toko Berkah Jaya', jarak: '450 m' },
    { nama: 'Kios Pasar Banjar', jarak: '700 m' }
  ];

  var mode = 'setor';
  var agenIdx = 0;
  var kode = '4821';
  var timer = null;
  var expiresAt = 0;

  function renderForm() {
    var agen = AGENTS[agenIdx];

    content.innerHTML =
      '<section class="seg" id="seg" role="tablist" aria-label="Jenis transaksi tunai">' +
        '<button data-m="setor" class="' + (mode === 'setor' ? 'active' : '') + '">Setor tunai</button>' +
        '<button data-m="tarik" class="' + (mode === 'tarik' ? 'active' : '') + '">Tarik tunai</button>' +
      '</section>' +

      '<p class="sub">Pilih agen atau warung terdekat.</p>' +
      '<section class="card" style="padding:8px 18px">' +
        AGENTS.map(function (a, i) {
          return '<button class="agent' + (i === agenIdx ? ' selected' : '') + '" data-i="' + i + '">' +
            '<svg class="icon" aria-hidden="true"><use href="#ic-pin"></use></svg>' +
            '<span class="grow"><strong>' + a.nama + '</strong><span class="sub">' + a.jarak + '</span></span>' +
            '<span class="mark"><svg class="icon" aria-hidden="true"><use href="#ic-check"></use></svg></span>' +
          '</button>';
        }).join('') +
      '</section>' +

      '<section class="code-box">' +
        '<p class="h3" id="judul-kode"></p>' +
        '<p class="code" id="kode">' + kode.split('').join(' ') + '</p>' +
        '<p class="sub">Tunjukkan kode ini ke agen. <span class="countdown" id="countdown">Berlaku 10 menit</span>. ' +
          'Agen akan meminta PIN kamu. Biaya layanan Rp2.000 ditampilkan sebelum transaksi.</p>' +
      '</section>' +

      '<div class="field">' +
        '<label for="nominal">Jumlah (Rp)</label>' +
        '<input class="input" id="nominal" inputmode="numeric" value="100000">' +
      '</div>' +
      '<div class="chips" id="chips">' +
        '<button class="chip chip--sm" data-n="50000">Rp50.000</button>' +
        '<button class="chip chip--sm" data-n="100000">Rp100.000</button>' +
        '<button class="chip chip--sm" data-n="200000">Rp200.000</button>' +
      '</div>' +
      '<p class="small" id="saldo-info"></p>' +

      '<button class="btn btn--primary" id="lanjut">' +
        '<svg class="icon" aria-hidden="true"><use href="#ic-lock"></use></svg> Masukkan PIN' +
      '</button>' +
      '<button class="btn btn--soft" id="refresh-kode" hidden>Buat kode baru</button>';

    var nominal = document.getElementById('nominal');
    KP.ui.digitsOnly(nominal);

    var saldoInfo = document.getElementById('saldo-info');
    var judul = document.getElementById('judul-kode');
    function syncInfo() {
      judul.textContent = (mode === 'setor' ? 'Setor tunai di ' : 'Tarik tunai di ') + agen.nama;
      saldoInfo.textContent = mode === 'setor'
        ? 'Saldo dompet: ' + KP.rupiah(p.saldo) + ' · biaya Rp2.000 dibayar tunai ke agen.'
        : 'Saldo dompet: ' + KP.rupiah(p.saldo) + ' · biaya Rp2.000 dipotong dari saldo.';
    }
    syncInfo();

    KP.ui.qsa('#seg button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        mode = btn.dataset.m;
        renderForm();
      });
    });

    KP.ui.qsa('#chips .chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        nominal.value = chip.dataset.n;
        KP.ui.qsa('#chips .chip').forEach(function (c) { c.classList.remove('active'); });
        chip.classList.add('active');
      });
    });

    KP.ui.qsa('.agent').forEach(function (btn) {
      btn.addEventListener('click', function () {
        agenIdx = Number(btn.dataset.i);
        renderForm();
      });
    });

    document.getElementById('refresh-kode').addEventListener('click', function () {
      kode = String(Math.floor(1000 + Math.random() * 9000));
      renderForm();
    });

    document.getElementById('lanjut').addEventListener('click', function () {
      var jumlah = Number(nominal.value.replace(/\D/g, ''));
      if (!jumlah || jumlah < 10000) {
        KP.ui.toast('Jumlah minimal Rp10.000');
        nominal.focus();
        return;
      }
      if (mode === 'tarik' && jumlah + 2000 > p.saldo) {
        KP.ui.toast('Saldo tidak cukup. Saldo kamu ' + KP.rupiah(p.saldo));
        return;
      }
      KP.ui.pin({
        title: 'PIN transaksi tunai',
        desc: mode === 'setor'
          ? 'Masukkan PIN untuk setor ' + KP.rupiah(jumlah) + ' di ' + agen.nama + '.'
          : 'Masukkan PIN untuk tarik ' + KP.rupiah(jumlah) + ' di ' + agen.nama + '.',
        onSuccess: function () {
          selesai(jumlah, agen);
        }
      });
    });

    startTimer();
  }

  function startTimer() {
    clearInterval(timer);
    expiresAt = Date.now() + 10 * 60 * 1000;
    tick();
    timer = setInterval(tick, 1000);
  }

  function tick() {
    var el = document.getElementById('countdown');
    if (!el) return;
    var left = Math.max(0, expiresAt - Date.now());
    if (left <= 0) {
      clearInterval(timer);
      el.textContent = 'Kode kedaluwarsa';
      var kodeEl = document.getElementById('kode');
      if (kodeEl) {
        kodeEl.textContent = 'Kode kedaluwarsa';
        kodeEl.classList.add('code--expired');
      }
      var lanjut = document.getElementById('lanjut');
      if (lanjut) lanjut.disabled = true;
      var refresh = document.getElementById('refresh-kode');
      if (refresh) refresh.hidden = false;
      return;
    }
    var m = Math.floor(left / 60000);
    var s = Math.floor((left % 60000) / 1000);
    el.textContent = 'Berlaku ' + m + ':' + String(s).padStart(2, '0');
  }

  function selesai(jumlah, agen) {
    clearInterval(timer);
    var biaya = 2000;
    if (mode === 'setor') {
      p.saldo += jumlah;
      KP.catatTransaksi(KP.role, 'masuk', 'Setor tunai di ' + agen.nama, jumlah);
    } else {
      p.saldo -= (jumlah + biaya);
      KP.catatTransaksi(KP.role, 'keluar', 'Tarik tunai di ' + agen.nama, jumlah + biaya);
    }
    KP.save();

    content.innerHTML =
      '<div class="hero">' +
        '<div class="hero-check"><svg class="icon" aria-hidden="true"><use href="#ic-check"></use></svg></div>' +
        '<h2>' + (mode === 'setor' ? 'Setor tunai berhasil' : 'Tarik tunai berhasil') + '</h2>' +
        '<p>' + (mode === 'setor'
          ? KP.rupiah(jumlah) + ' masuk ke saldo dompetmu.'
          : KP.rupiah(jumlah) + ' sudah kamu terima dari agen.') + '</p>' +
      '</div>' +
      '<section class="card">' +
        '<div class="kv">' +
          '<div class="kv-row"><span>Agen</span><span>' + agen.nama + '</span></div>' +
          '<div class="kv-row"><span>Kode transaksi</span><span>' + kode + '</span></div>' +
          '<div class="kv-row"><span>Jumlah</span><span>' + KP.rupiah(jumlah) + '</span></div>' +
          '<div class="kv-row"><span>Biaya layanan</span><span>' +
            (mode === 'setor' ? KP.rupiah(biaya) + ' (tunai)' : KP.rupiah(biaya)) + '</span></div>' +
          '<div class="kv-row" style="border-top:2px solid var(--border);border-bottom:0;font-weight:800">' +
            '<span>Saldo sekarang</span><span>' + KP.rupiah(p.saldo) + '</span></div>' +
        '</div>' +
      '</section>' +
      '<div class="notice notice--green">' +
        '<svg class="icon" aria-hidden="true"><use href="#ic-receipt"></use></svg>' +
        '<span>Bukti transaksi digital tersimpan. Tunjukkan kepada agen bila diperlukan.</span>' +
      '</div>' +
      '<a class="btn btn--primary" href="beranda.html">Selesai</a>';
  }

  renderForm();
})();
