/* =========================================================
   KuliPay — page-riwayat.js
   Riwayat transaksi dengan penyaring masuk/keluar dan struk.
   ========================================================= */
(function () {
  'use strict';

  var p = KP.data;
  var pemberi = KP.role === 'pemberi';
  var content = document.getElementById('content');
  var filter = 'semua';

  function daftar() {
    var semua = (p.transaksi || []).slice().sort(function (a, b) {
      return String(b.iso || '').localeCompare(String(a.iso || ''));
    });
    if (filter === 'masuk') return semua.filter(function (t) { return t.tipe === 'masuk'; });
    if (filter === 'keluar') return semua.filter(function (t) { return t.tipe === 'keluar'; });
    return semua;
  }

  function render() {
    var semua = p.transaksi || [];
    var items = daftar();
    var masuk = semua.filter(function (t) { return t.tipe === 'masuk'; })
      .reduce(function (s, t) { return s + (Number(t.nominal) || 0); }, 0);
    var keluar = semua.filter(function (t) { return t.tipe === 'keluar'; })
      .reduce(function (s, t) { return s + (Number(t.nominal) || 0); }, 0);

    content.innerHTML =
      '<section class="card card--green-soft">' +
        '<p class="small">Saldo dompet saat ini</p>' +
        '<p class="saldo-amount" style="color:var(--green);font-size:34px;margin:2px 0 0">' +
          KP.rupiah(p.saldo) + '</p>' +
        '<div class="row" style="margin-top:12px">' +
          '<span class="small">Masuk ' + KP.rupiah(masuk) + '</span>' +
          '<span class="small">Keluar ' + KP.rupiah(keluar) + '</span>' +
        '</div>' +
      '</section>' +

      '<section class="seg seg--sm" id="seg" role="tablist" aria-label="Saring riwayat">' +
        '<button data-f="semua" class="' + (filter === 'semua' ? 'active' : '') + '">Semua</button>' +
        '<button data-f="masuk" class="' + (filter === 'masuk' ? 'active' : '') + '">Masuk</button>' +
        '<button data-f="keluar" class="' + (filter === 'keluar' ? 'active' : '') + '">Keluar</button>' +
      '</section>' +

      (items.length
        ? '<section class="card" style="padding:4px 18px">' +
            items.map(function (t, i) {
              var masukTx = t.tipe === 'masuk';
              return '<button class="list-item" data-idx="' + i + '" ' +
                'style="width:100%;padding-left:0;padding-right:0;background:none;text-align:left">' +
                '<span class="tick' + (masukTx ? '' : ' tick--off') + '" style="' +
                  (masukTx ? '' : 'background:var(--red-tint);border-color:var(--red-border);color:var(--red)') + '">' +
                  '<svg class="icon" aria-hidden="true"><use href="#ic-' + (masukTx ? 'check' : 'send') + '"></use></svg>' +
                '</span>' +
                '<span class="grow">' +
                  '<strong>' + t.judul + '</strong>' +
                  '<span class="sub">' + (t.iso ? KP.labelTanggal(t.iso) : t.tanggal) +
                    (t.metode ? ' · ' + t.metode : '') +
                    (t.status ? ' · ' + t.status : '') + '</span>' +
                '</span>' +
                '<span class="amount ' + (masukTx ? 'money-green' : 'money-red') + '">' +
                  (masukTx ? '+' : '−') + ' ' + KP.rupiah(t.nominal) + '</span>' +
              '</button>';
            }).join('') +
          '</section>'
        : '<div class="empty">' +
            '<svg class="icon" aria-hidden="true"><use href="#ic-receipt"></use></svg>' +
            '<strong>Belum ada transaksi</strong>' +
            '<p>' + (pemberi
              ? 'Transaksi muncul setelah kamu membayar upah atau mencatat tabungan.'
              : 'Transaksi muncul setelah upah dikonfirmasi atau kamu mengirim uang.') + '</p>' +
            '<a class="btn btn--soft" href="beranda.html">Kembali ke Beranda</a>' +
          '</div>') +

      (pemberi && KP.mode === 'kosong'
        ? '<div class="notice">' +
            '<svg class="icon" aria-hidden="true"><use href="#ic-info"></use></svg>' +
            '<span><strong>Saldo awal Rp3.000.000</strong> dicatat sebagai saldo dompet, ' +
              'bukan pendapatan usaha di Pembukuan.</span>' +
          '</div>'
        : '') +

      '<p class="footer-note">Ketuk transaksi untuk melihat bukti pembayaran.</p>';

    KP.ui.qsa('#seg button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        filter = btn.dataset.f;
        render();
      });
    });

    KP.ui.qsa('[data-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        KP.ui.struk(items[Number(btn.dataset.idx)]);
      });
    });
  }

  render();
})();
