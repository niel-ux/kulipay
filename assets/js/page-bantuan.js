/* =========================================================
   KuliPay — page-bantuan.js
   Layanan pelanggan, pengaduan, edukasi keamanan.
   ========================================================= */
(function () {
  'use strict';

  var p = KP.data;
  var content = document.getElementById('content');

  function render() {
    content.innerHTML =
      '<div class="grid-2">' +
        '<button class="card contact-card" id="chat-btn">' +
          '<svg class="icon" aria-hidden="true"><use href="#ic-chat"></use></svg>' +
          'Chat CS' +
        '</button>' +
        '<button class="card contact-card" id="telp-btn">' +
          '<svg class="icon" aria-hidden="true"><use href="#ic-phone"></use></svg>' +
          'Telepon' +
        '</button>' +
      '</div>' +

      '<section class="card">' +
        '<p class="h3">Sampaikan pengaduan</p>' +
        '<div class="field" style="margin-top:12px">' +
          '<label class="sr-only" for="isi">Ceritakan masalahmu</label>' +
          '<textarea class="input" id="isi" placeholder="Tulis masalahmu di sini"></textarea>' +
        '</div>' +
        '<button class="btn btn--primary" id="kirim" style="margin-top:14px">Kirim pengaduan</button>' +
      '</section>' +

      '<div id="daftar-tiket"></div>' +

      '<h2 class="h2">Biar aman</h2>' +

      '<section class="card edu-card edu-card--red">' +
        '<p class="edu-head">' +
          '<svg class="icon" aria-hidden="true"><use href="#ic-lock"></use></svg>' +
          'Jangan bagikan OTP' +
        '</p>' +
        '<p>Petugas KuliPay tidak pernah meminta kode OTP atau PIN.</p>' +
      '</section>' +

      '<p class="footer-note">' +
        '<button class="link-btn" id="reset-data">Atur ulang data</button>' +
      '</p>';

    document.getElementById('chat-btn').addEventListener('click', bukaChat);
    document.getElementById('telp-btn').addEventListener('click', bukaTelepon);
    document.getElementById('kirim').addEventListener('click', kirimPengaduan);
    document.getElementById('reset-data').addEventListener('click', bukaReset);
    renderTiket();
  }

  function renderTiket() {
    var el = document.getElementById('daftar-tiket');
    if (!p.pengaduan.length) {
      el.innerHTML = '';
      return;
    }
    el.innerHTML =
      '<section class="card">' +
        '<p class="h3">Pengaduan kamu</p>' +
        '<div class="list" style="margin-top:12px;background:#fff">' +
          p.pengaduan.map(function (t) {
            return '<div class="list-item">' +
              '<div class="grow">' +
                '<strong>' + t.tiket + ' · ' + t.kategori + '</strong>' +
                '<span class="sub">' + t.tanggal + ' · ' + t.isi + '</span>' +
              '</div>' +
              '<span class="pill pill--green">' + t.status + '</span>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</section>';
  }

  function kirimPengaduan() {
    var isi = document.getElementById('isi').value.trim();
    if (isi.length < 10) {
      KP.ui.toast('Tulis masalahmu minimal 10 karakter');
      return;
    }
    var tiket = {
      tiket: KP.tiket('KLP'),
      kategori: 'Umum',
      isi: isi,
      status: 'Diterima',
      tanggal: KP.tanggal()
    };
    p.pengaduan.unshift(tiket);
    KP.save();
    document.getElementById('isi').value = '';
    renderTiket();
    KP.ui.toast('Pengaduan terkirim · ' + tiket.tiket);
  }

  function bukaChat() {
    KP.ui.sheet({
      title: 'Chat CS',
      desc: 'Petugas KuliPay · setiap hari 08.00–20.00',
      body:
        '<div class="chat" id="chat-log">' +
          '<div class="bubble bubble--cs">Halo, saya Rina dari KuliPay. Ada yang bisa dibantu?</div>' +
        '</div>' +
        '<div class="row" style="gap:8px;align-items:flex-end">' +
          '<input class="input" id="chat-input" placeholder="Tulis pesan..." style="flex:1">' +
          '<button class="btn btn--primary btn--sm" id="chat-send">Kirim</button>' +
        '</div>',
      secondary: 'Tutup',
      onMount: function (overlay) {
        var input = overlay.querySelector('#chat-input');
        var log = overlay.querySelector('#chat-log');
        function kirim() {
          var teks = input.value.trim();
          if (!teks) return;
          var me = document.createElement('div');
          me.className = 'bubble bubble--me';
          me.textContent = teks;
          log.appendChild(me);
          input.value = '';
          log.scrollTop = log.scrollHeight;
          setTimeout(function () {
            var cs = document.createElement('div');
            cs.className = 'bubble bubble--cs';
            cs.textContent = 'Terima kasih, pesanmu sudah kami catat. Petugas akan membalas di aplikasi.';
            log.appendChild(cs);
            log.scrollTop = log.scrollHeight;
          }, 700);
        }
        overlay.querySelector('#chat-send').addEventListener('click', kirim);
        input.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') kirim();
        });
      }
    });
  }

  function bukaTelepon() {
    KP.ui.sheet({
      title: 'Telepon CS',
      desc: 'Layanan pengaduan KuliPay',
      body:
        '<section class="card center">' +
          '<p class="h3">0812-1234-5678</p>' +
          '<p class="sub">Setiap hari 08.00–20.00 WIB</p>' +
        '</section>' +
        '<div class="notice">' +
          '<svg class="icon" aria-hidden="true"><use href="#ic-lock"></use></svg>' +
          '<span>Petugas tidak pernah meminta OTP atau PIN. Jangan berikan kode kepada siapa pun.</span>' +
        '</div>',
      primary: 'Salin nomor',
      secondary: 'Tutup',
      onPrimary: function () {
        var nomor = '081212345678';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(nomor).then(function () {
            KP.ui.toast('Nomor CS disalin');
          }).catch(function () {
            KP.ui.toast('Nomor CS: 0812-1234-5678');
          });
        } else {
          KP.ui.toast('Nomor CS: 0812-1234-5678');
        }
      }
    });
  }

  function bukaReset() {
    KP.ui.sheet({
      title: 'Atur ulang data?',
      desc: KP.mode === 'kosong'
        ? 'Semua perubahan (pekerja, hari kerja, upah, transaksi) akan dihapus dan kembali ke kondisi awal. Saldo awal pemberi kerja Rp3.000.000.'
        : 'Semua perubahan (upah, tabungan, pembayaran, pengaduan) akan dikembalikan ke data laporan pekan 7–13 November 2026.',
      body: '<div class="notice notice--red">' +
        '<svg class="icon" aria-hidden="true"><use href="#ic-alert"></use></svg>' +
        '<span>Semua perubahan akan hilang, termasuk tautan nomor HP. Tindakan ini tidak bisa dibatalkan.</span></div>',
      primary: 'Ya, atur ulang',
      secondary: 'Batal',
      onPrimary: function (overlay, close) {
        close();
        KP.reset();
        window.location.href = '../index.html';
      }
    });
  }

  render();
})();
