/* =========================================================
   KuliPay — page-kirim.js
   Dipakai oleh aplikasi pekerja dan pemberi kerja.
   ========================================================= */
(function () {
  'use strict';

  var p = KP.data;
  var content = document.getElementById('content');
  var metode = 'hp';
  var draft = null;
  var lastTx = null;

  var BIAYA_BANK = 2500;
  var BANKS = ['BCA', 'BRI', 'BNI', 'Mandiri', 'BSI'];

  function namaPenerima(nomor) {
    var d = KP.normHp(nomor);
    if (KP.role === 'pekerja' && d === KP.normHp(KP.state.pemberi.hp)) {
      return KP.state.pemberi.nama || 'Pemberi kerja';
    }
    if (KP.role === 'pemberi' && KP.state.pekerja.terdaftar &&
        d === KP.normHp(KP.state.pekerja.hp)) {
      return KP.state.pekerja.nama || 'Pekerja';
    }
    return 'Penerima KuliPay';
  }

  function inisial(nama) {
    return nama.split(' ').filter(Boolean).slice(0, 2)
      .map(function (w) { return w.charAt(0); }).join('').toUpperCase();
  }

  function contohTujuan() {
    if (KP.role === 'pekerja') return KP.state.pemberi.hp || '';
    var w = (KP.state.pemberi.pekerja || [])[0];
    return w ? w.hp : '';
  }

  function renderForm() {
    content.innerHTML =
      '<section class="seg" id="seg" role="tablist" aria-label="Tujuan pengiriman">' +
        '<button data-m="hp" class="' + (metode === 'hp' ? 'active' : '') + '" role="tab" aria-selected="' + (metode === 'hp') + '">Ke nomor HP</button>' +
        '<button data-m="bank" class="' + (metode === 'bank' ? 'active' : '') + '" role="tab" aria-selected="' + (metode === 'bank') + '">Ke bank</button>' +
      '</section>' +

      '<div id="blok-hp"' + (metode === 'hp' ? '' : ' hidden') + '>' +
        '<div class="field">' +
          '<label for="tujuan">Nomor HP penerima</label>' +
          '<input class="input" id="tujuan" type="tel" inputmode="tel" maxlength="13" placeholder="Mis. 0857 1122 3344"' +
            (KP.mode === 'contoh' && contohTujuan() ? ' value="' + contohTujuan() + '"' : '') + '>' +
        '</div>' +
      '</div>' +

      '<div id="blok-bank"' + (metode === 'bank' ? '' : ' hidden') + '>' +
        '<div class="field">' +
          '<label for="bank">Bank tujuan</label>' +
          '<select class="input" id="bank">' +
            BANKS.map(function (b) { return '<option>' + b + '</option>'; }).join('') +
          '</select>' +
        '</div>' +
        '<div class="field" style="margin-top:12px">' +
          '<label for="rekening">Nomor rekening</label>' +
          '<input class="input" id="rekening" inputmode="numeric" placeholder="Nomor rekening">' +
        '</div>' +
      '</div>' +

      '<div class="field">' +
        '<label for="jumlah">Jumlah (Rp)</label>' +
        '<input class="input" id="jumlah" inputmode="numeric"' +
          (KP.mode === 'contoh' ? ' value="100000"' : ' placeholder="100000"') + '>' +
      '</div>' +

      '<button class="btn btn--primary" id="lanjut">Lanjut</button>';

    KP.ui.digitsOnly(document.getElementById('jumlah'));
    KP.ui.digitsOnly(document.getElementById('rekening'));

    KP.ui.qsa('#seg button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        metode = btn.dataset.m;
        KP.ui.qsa('#seg button').forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('active', on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        document.getElementById('blok-hp').hidden = metode !== 'hp';
        document.getElementById('blok-bank').hidden = metode !== 'bank';
      });
    });

    document.getElementById('lanjut').addEventListener('click', function () {
      var jumlah = Number(document.getElementById('jumlah').value.replace(/\D/g, ''));
      var biaya = metode === 'bank' ? BIAYA_BANK : 0;

      if (!jumlah || jumlah < 10000) {
        KP.ui.toast('Jumlah minimal Rp10.000');
        return;
      }
      if (jumlah + biaya > p.saldo) {
        KP.ui.toast('Saldo tidak cukup. Saldo kamu ' + KP.rupiah(p.saldo));
        return;
      }

      if (metode === 'hp') {
        var nomor = document.getElementById('tujuan').value.trim();
        if (nomor.replace(/\D/g, '').length < 10 || nomor.replace(/\D/g, '').length > 13) {
          KP.ui.toast('Nomor HP penerima harus 10–13 angka');
          return;
        }
        if (KP.normHp(nomor) === KP.normHp(p.hp)) {
          KP.ui.toast('Nomor penerima sama dengan nomor kamu');
          return;
        }
        var nama = namaPenerima(nomor);
        if (nama === 'Penerima KuliPay') {
          KP.ui.toast('Nomor ini belum terdaftar di KuliPay');
          return;
        }
        draft = {
          metode: 'hp',
          nama: nama,
          tujuan: nomor,
          jumlah: jumlah,
          biaya: 0,
          label: 'Kirim ke ' + nama
        };
      } else {
        var rek = document.getElementById('rekening').value.replace(/\D/g, '');
        var bank = document.getElementById('bank').value;
        if (rek.length < 8) {
          KP.ui.toast('Nomor rekening minimal 8 angka');
          return;
        }
        draft = {
          metode: 'bank',
          nama: 'Rekening ' + bank,
          tujuan: bank + ' •••• ' + rek.slice(-4),
          jumlah: jumlah,
          biaya: biaya,
          label: 'Transfer bank ' + bank
        };
      }

      renderKonfirmasi();
    });
  }

  function renderKonfirmasi() {
    var total = draft.jumlah + draft.biaya;
    content.innerHTML =
      '<p class="sub center">Periksa nama dan nominal sebelum melanjutkan.</p>' +
      '<section class="card center">' +
        '<div class="avatar" style="margin:0 auto 10px">' +
          (draft.metode === 'bank'
            ? '<svg class="icon" aria-hidden="true"><use href="#ic-bank"></use></svg>'
            : inisial(draft.nama)) +
        '</div>' +
        '<p class="h3">' + draft.nama + '</p>' +
        '<p class="sub">' + draft.tujuan + '</p>' +
      '</section>' +
      '<section class="card">' +
        '<div class="kv">' +
          '<div class="kv-row"><span>Jumlah</span><span>' + KP.rupiah(draft.jumlah) + '</span></div>' +
          '<div class="kv-row"><span>Biaya</span><span>' + (draft.biaya ? KP.rupiah(draft.biaya) : 'Gratis') + '</span></div>' +
          '<div class="kv-row kv-row--total"><span>Total</span><span>' + KP.rupiah(total) + '</span></div>' +
        '</div>' +
      '</section>' +
      '<div class="notice">' +
        '<svg class="icon" aria-hidden="true"><use href="#ic-shield"></use></svg>' +
        '<span>Pastikan nama penerima sudah benar. Uang yang sudah dikirim tidak dapat dibatalkan.</span>' +
      '</div>' +
      '<div class="stack">' +
        '<button class="btn btn--primary" id="kirim">' +
          '<svg class="icon" aria-hidden="true"><use href="#ic-lock"></use></svg> Kirim dengan PIN' +
        '</button>' +
        '<button class="btn btn--soft" id="ubah">Ubah</button>' +
      '</div>';

    document.getElementById('ubah').addEventListener('click', renderForm);
    document.getElementById('kirim').addEventListener('click', function () {
      KP.ui.pin({
        title: 'PIN pengiriman',
        desc: 'Masukkan PIN 6 angka untuk mengirim ' + KP.rupiah(draft.jumlah) + ' ke ' + draft.nama + '.',
        onSuccess: kirim
      });
    });
  }

  function kirim() {
    var total = draft.jumlah + draft.biaya;
    p.saldo -= total;
    lastTx = KP.catatTransaksi(KP.role, 'keluar', draft.label, total, {
      metode: draft.metode === 'bank' ? 'Transfer bank' : 'Saldo KuliPay',
      penerima: draft.nama,
      tujuan: draft.tujuan,
      status: 'Terkirim'
    });

    if (draft.metode === 'hp') {
      var tujuan = KP.normHp(draft.tujuan);
      if (KP.role === 'pekerja' && tujuan === KP.normHp(KP.state.pemberi.hp)) {
        KP.state.pemberi.saldo += draft.jumlah;
        KP.catatTransaksi('pemberi', 'masuk', 'Uang dari ' + (p.nama || 'pekerja'),
          draft.jumlah, {
            pengirim: p.nama || 'Pekerja',
            metode: 'Saldo KuliPay',
            status: 'Diterima'
          });
      } else if (KP.role === 'pemberi' && tujuan === KP.normHp(KP.state.pekerja.hp)) {
        KP.state.pekerja.saldo += draft.jumlah;
        KP.catatTransaksi('pekerja', 'masuk', 'Uang dari ' + (p.nama || 'pemberi kerja'),
          draft.jumlah, {
            pengirim: p.nama || 'Pemberi kerja',
            metode: 'Saldo KuliPay',
            status: 'Diterima'
          });
      }
    }

    KP.save();
    KP.ui.toast('Uang terkirim');
    renderSukses(total);
  }

  function renderSukses(total) {
    var waktu = lastTx && lastTx.iso ? KP.waktu(lastTx.iso) : '';
    var teksBukti = 'KuliPay · ' + (lastTx ? lastTx.ref : '') + '\n' +
      'Kirim uang: ' + KP.rupiah(draft.jumlah) + '\n' +
      'Penerima: ' + draft.nama + '\n' +
      'Tujuan: ' + draft.tujuan + '\n' +
      (waktu ? 'Waktu: ' + waktu : '');

    content.innerHTML =
      '<div class="hero">' +
        '<div class="hero-check"><svg class="icon" aria-hidden="true"><use href="#ic-check"></use></svg></div>' +
        '<h2>Uang terkirim</h2>' +
        '<p>' + KP.rupiah(draft.jumlah) + ' terkirim ke ' + draft.nama + '.</p>' +
      '</div>' +
      '<section class="card">' +
        '<div class="kv">' +
          '<div class="kv-row"><span>Referensi</span><span>' + (lastTx ? lastTx.ref : '—') + '</span></div>' +
          '<div class="kv-row"><span>Penerima</span><span>' + KP.ui.esc(draft.nama) + '</span></div>' +
          '<div class="kv-row"><span>Tujuan</span><span>' + KP.ui.esc(draft.tujuan) + '</span></div>' +
          '<div class="kv-row"><span>Jumlah</span><span>' + KP.rupiah(draft.jumlah) + '</span></div>' +
          '<div class="kv-row"><span>Biaya</span><span>' + (draft.biaya ? KP.rupiah(draft.biaya) : 'Gratis') + '</span></div>' +
          (waktu ? '<div class="kv-row"><span>Waktu</span><span>' + waktu + '</span></div>' : '') +
          '<div class="kv-row kv-row--total"><span>Total</span><span>' + KP.rupiah(total) + '</span></div>' +
        '</div>' +
      '</section>' +
      '<div class="notice notice--green">' +
        '<svg class="icon" aria-hidden="true"><use href="#ic-receipt"></use></svg>' +
        '<span>Bukti transaksi tersimpan di Riwayat dan bisa kamu bagikan.</span>' +
      '</div>' +
      '<div class="stack">' +
        '<button class="btn btn--soft" id="wa">' +
          '<svg class="icon" aria-hidden="true"><use href="#ic-chat"></use></svg> Bagikan bukti' +
        '</button>' +
        '<a class="btn btn--primary" href="beranda.html">Selesai</a>' +
      '</div>' +
      '<p class="small center">Saldo sekarang: <b>' + KP.rupiah(p.saldo) + '</b></p>';

    document.getElementById('wa').addEventListener('click', function () {
      KP.ui.bagikan(teksBukti, 'Bukti pengiriman KuliPay');
    });
  }

  renderForm();
})();
