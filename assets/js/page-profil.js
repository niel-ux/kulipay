/* =========================================================
   KuliPay — page-profil.js
   Profil, data akun, status tautan, aksesibilitas, keluar.
   Dipakai aplikasi pekerja dan pemberi kerja.
   ========================================================= */
(function () {
  'use strict';

  var p = KP.data;
  var pemberi = KP.role === 'pemberi';
  var content = document.getElementById('content');

  function kartuData() {
    if (pemberi) {
      var jumlah = p.pekerja.length;
      var terhubung = KP.pekerjaTerhubung();
      return '<section class="card">' +
        '<p class="h3">Data usaha</p>' +
        '<div class="kv" style="margin-top:8px">' +
          baris('Nama', p.nama || '—') +
          baris('Usaha / proyek', p.usaha || '—') +
          baris('Nomor HP', p.hp || '—') +
          baris('Pekerja terdaftar', jumlah + ' orang') +
          baris('Terhubung ke akun', terhubung + ' dari ' + jumlah) +
        '</div>' +
        '<button class="btn btn--soft" id="ubah" style="margin-top:14px">Ubah data usaha</button>' +
      '</section>';
    }

    var w = KP.pekerjaSaya();
    return '<section class="card">' +
      '<p class="h3">Data akun</p>' +
      '<div class="kv" style="margin-top:8px">' +
        baris('Nama', p.nama || '—') +
        baris('Nomor HP', p.hp || '—') +
        baris('Upah per hari', KP.tarifSaya() ? KP.rupiah(KP.tarifSaya()) : 'Belum ada') +
        baris('Pemberi kerja', w ? KP.state.pemberi.nama : 'Belum terhubung') +
      '</div>' +
      '<button class="btn btn--soft" id="ubah" style="margin-top:14px">Ubah nama atau nomor HP</button>' +
    '</section>';
  }

  function baris(label, nilai) {
    return '<div class="kv-row"><span>' + label + '</span><span>' + nilai + '</span></div>';
  }

  function kartuTautan() {
    if (pemberi) return '';
    var w = KP.pekerjaSaya();
    if (w) {
      return '<section class="card card--green-soft">' +
        '<div class="row">' +
          '<span class="pill pill--green">' +
            '<svg class="icon" aria-hidden="true"><use href="#ic-check"></use></svg> Terhubung' +
          '</span>' +
          '<span class="small">' + KP.pekerjaTerhubung() + ' akun cocok</span>' +
        '</div>' +
        '<p class="h3" style="margin-top:10px">' + KP.state.pemberi.nama + '</p>' +
        '<p class="sub">' + (KP.state.pemberi.usaha || 'Pemberi kerja') +
          ' · ' + KP.rupiah(w.tarif) + '/hari</p>' +
        '<p class="small" style="margin-top:8px">Nomor HP kamu cocok dengan catatan pemberi kerja. ' +
          'Jadwal dan upah muncul otomatis.</p>' +
      '</section>';
    }
    return '<section class="empty">' +
      '<svg class="icon" aria-hidden="true"><use href="#ic-users"></use></svg>' +
      '<strong>Belum terhubung ke pemberi kerja</strong>' +
      '<p>Minta pemberi kerja menambahkan nomor HP kamu di menu Jadwal Kerja. ' +
        'Nomor harus sama persis, misalnya 0812…</p>' +
      '<button class="btn btn--soft" id="salinkan">Salin nomor HP saya</button>' +
    '</section>';
  }

  function kartuAkses() {
    var set = KP.state.pengaturan || {};
    return '<section class="card">' +
      '<p class="h3">Aksesibilitas</p>' +
      '<div class="row" style="margin-top:12px">' +
        '<div class="grow">' +
          '<p class="label">Ukuran teks besar</p>' +
          '<p class="small">Tulisan dan tombol sedikit lebih besar.</p>' +
        '</div>' +
        '<label class="switch">' +
          '<input type="checkbox" id="teks-besar" aria-label="Ukuran teks besar"' +
            (set.teksBesar ? ' checked' : '') + '>' +
          '<span class="slider"></span>' +
        '</label>' +
      '</div>' +
      '<div class="divider" style="margin:14px 0"></div>' +
      '<div class="row">' +
        '<div class="grow">' +
          '<p class="label">Bacakan otomatis</p>' +
          '<p class="small">Saldo dibacakan setiap membuka Beranda.</p>' +
        '</div>' +
        '<label class="switch">' +
          '<input type="checkbox" id="bacakan-auto" aria-label="Bacakan saldo otomatis"' +
            (set.bacakanOtomatis ? ' checked' : '') + '>' +
          '<span class="slider"></span>' +
        '</label>' +
      '</div>' +
    '</section>';
  }

  function render() {
    var inisial = KP.ui.inisial(p.nama || '?');
    var sub = pemberi
      ? (p.usaha || 'Usaha kecil') + ' · ' + (p.hp || 'nomor belum diisi')
      : (KP.terhubung() ? 'Terhubung ke ' + KP.state.pemberi.nama : 'Belum terhubung ke pemberi kerja');

    content.innerHTML =
      '<section class="profile-head">' +
        '<span class="avatar">' + inisial + '</span>' +
        '<h2>' + (p.nama || 'Tanpa nama') + '</h2>' +
        '<p class="sub">' + sub + '</p>' +
        '<span class="pill pill--plain" style="margin-top:6px">' +
          (pemberi ? 'Akun pemberi kerja' : 'Akun pekerja') + '</span>' +
      '</section>' +

      kartuTautan() +
      kartuData() +
      kartuAkses() +

      '<section class="card">' +
        '<div class="row">' +
          '<div class="grow">' +
            '<p class="label">Sumber data</p>' +
            '<p class="small">' + (KP.mode === 'kosong'
              ? 'Data milikmu sendiri'
              : 'Data laporan pekan 7–13 November 2026') + '</p>' +
          '</div>' +
          '<a class="link-btn" href="../index.html">Ganti</a>' +
        '</div>' +
      '</section>' +

      '<section class="card">' +
        '<div class="row">' +
          '<div class="grow">' +
            '<p class="label">Tentang KuliPay</p>' +
            '<p class="small">Versi 1.0 · data tersimpan di perangkat ini</p>' +
          '</div>' +
          '<button class="link-btn" id="tentang">Buka</button>' +
        '</div>' +
      '</section>' +

      '<div class="stack">' +
        '<button class="btn btn--soft" id="keluar" style="color:var(--red)">' +
          '<svg class="icon" aria-hidden="true"><use href="#ic-ban"></use></svg> Keluar dari akun' +
        '</button>' +
        '<button class="btn btn--soft" id="reset">Atur ulang data</button>' +
      '</div>' +

      '<p class="footer-note">Keluar tidak menghapus data. Nomor HP tetap tersimpan supaya ' +
        'tautan dengan pemberi kerja tidak hilang.</p>';

    pasangAksi();
  }

  function pasangAksi() {
    var ubah = document.getElementById('ubah');
    if (ubah) ubah.addEventListener('click', bukaUbah);

    var salin = document.getElementById('salinkan');
    if (salin) salin.addEventListener('click', function () {
      var nomor = p.hp || '';
      if (navigator.clipboard && navigator.clipboard.writeText && nomor) {
        navigator.clipboard.writeText(nomor).then(function () {
          KP.ui.toast('Nomor HP disalin');
        }).catch(function () {
          KP.ui.toast('Nomor HP: ' + nomor);
        });
      } else {
        KP.ui.toast('Nomor HP: ' + (nomor || 'belum diisi'));
      }
    });

    var besar = document.getElementById('teks-besar');
    besar.addEventListener('change', function () {
      KP.state.pengaturan.teksBesar = besar.checked;
      KP.ui.terapkanPengaturan();
      KP.save();
      KP.ui.toast(besar.checked ? 'Ukuran teks diperbesar' : 'Ukuran teks normal');
    });

    var auto = document.getElementById('bacakan-auto');
    auto.addEventListener('change', function () {
      KP.state.pengaturan.bacakanOtomatis = auto.checked;
      KP.save();
      KP.ui.toast(auto.checked ? 'Saldo akan dibacakan otomatis' : 'Bacaan otomatis dimatikan');
    });

    document.getElementById('keluar').addEventListener('click', function () {
      KP.ui.sheet({
        title: 'Keluar dari akun?',
        desc: 'Data tetap tersimpan. Saat masuk lagi, nomor HP dan tautan dengan pemberi kerja masih ada.',
        body: '<div class="notice"><svg class="icon" aria-hidden="true"><use href="#ic-info"></use></svg>' +
          '<span>Kamu bisa masuk lagi lewat halaman pendaftaran dengan tombol ' +
          '<strong>Lanjut sebagai ' + (p.nama || 'akun ini') + '</strong>.</span></div>',
        primary: 'Ya, keluar',
        secondary: 'Batal',
        onPrimary: function (overlay, close) {
          close();
          p.masuk = false;
          KP.save();
          window.location.href = 'index.html';
        }
      });
    });

    document.getElementById('tentang').addEventListener('click', function () {
      KP.ui.sheet({
        title: 'Tentang KuliPay',
        desc: 'Versi 1.0 · dompet, tabungan, dan catatan upah untuk pekerja harian.',
        body:
          '<div class="kv">' +
            '<div class="kv-row"><span>Penyimpanan</span><span>Perangkat ini</span></div>' +
            '<div class="kv-row"><span>Sinkronisasi</span><span>Antar-tab peramban</span></div>' +
            '<div class="kv-row"><span>PIN dan OTP</span><span>6 angka</span></div>' +
          '</div>' +
          '<div class="notice">' +
            '<svg class="icon" aria-hidden="true"><use href="#ic-shield"></use></svg>' +
            '<span>Data disimpan di peramban ini dan tidak dikirim ke server. ' +
              'PIN serta OTP pada versi ini menjaga alur penggunaan, bukan verifikasi server. ' +
              'Tidak ada uang sungguhan yang dipindahkan.</span>' +
          '</div>',
        secondary: 'Tutup'
      });
    });

    document.getElementById('reset').addEventListener('click', function () {
      KP.ui.sheet({
        title: 'Atur ulang data?',
        desc: KP.mode === 'kosong'
          ? 'Kembali ke kondisi awal: belum ada pekerja, hari kerja, upah, atau transaksi. Saldo awal pemberi kerja Rp3.000.000.'
          : 'Kembali ke data laporan pekan 7–13 November 2026.',
        body: '<div class="notice notice--red"><svg class="icon" aria-hidden="true"><use href="#ic-alert"></use></svg>' +
          '<span>Semua perubahan akan hilang, termasuk tautan nomor HP. Tindakan ini tidak bisa dibatalkan.</span></div>',
        primary: 'Ya, atur ulang',
        secondary: 'Batal',
        onPrimary: function (overlay, close) {
          close();
          KP.reset(KP.mode);
          window.location.href = '../index.html';
        }
      });
    });
  }

  function bukaUbah() {
    var isi;
    if (pemberi) {
      isi =
        '<div class="field"><label for="u-nama">Nama lengkap</label>' +
        '<input class="input" id="u-nama" value="' + (p.nama || '') + '"></div>' +
        '<div class="field"><label for="u-usaha">Nama usaha atau proyek</label>' +
        '<input class="input" id="u-usaha" value="' + (p.usaha || '') + '" placeholder="Nama usaha atau proyek"></div>' +
        '<div class="field"><label for="u-hp">Nomor HP</label>' +
        '<input class="input" id="u-hp" type="tel" inputmode="tel" maxlength="13" value="' + (p.hp || '') + '"></div>';
    } else {
      isi =
        '<div class="field"><label for="u-nama">Nama lengkap</label>' +
        '<input class="input" id="u-nama" value="' + (p.nama || '') + '"></div>' +
        '<div class="field"><label for="u-panggilan">Nama panggilan (opsional)</label>' +
        '<input class="input" id="u-panggilan" value="' + (p.panggilan || '') + '" placeholder="Nama panggilan"></div>' +
        '<div class="field"><label for="u-hp">Nomor HP</label>' +
        '<input class="input" id="u-hp" type="tel" inputmode="tel" maxlength="13" value="' + (p.hp || '') + '"></div>' +
        '<div class="notice"><svg class="icon" aria-hidden="true"><use href="#ic-info"></use></svg>' +
        '<span>Nomor HP menentukan tautan dengan pemberi kerja. ' +
        'Minta mereka memakai nomor yang sama.</span></div>';
    }

    function simpanData(nama, hp, panggilan, usaha) {
      p.nama = nama;
      p.hp = hp;
      if (pemberi) {
        p.usaha = usaha || 'Usaha kecil';
      } else {
        p.panggilan = panggilan;
        p.terdaftar = true;
      }
      KP.save();
      render();
    }

    KP.ui.sheet({
      title: pemberi ? 'Ubah data usaha' : 'Ubah data akun',
      desc: 'Perubahan langsung tersimpan di perangkat ini.',
      body: isi,
      primary: 'Simpan',
      secondary: 'Batal',
      onMount: function (overlay) {
        KP.ui.digitsOnly(overlay.querySelector('#u-hp'));
      },
      onPrimary: function (overlay, close) {
        var nama = overlay.querySelector('#u-nama').value.trim();
        var hp = overlay.querySelector('#u-hp').value.trim();
        var panggilan = pemberi ? '' : overlay.querySelector('#u-panggilan').value.trim();
        var usaha = pemberi ? overlay.querySelector('#u-usaha').value.trim() : '';
        var nomor = hp.replace(/\D/g, '');

        if (nama.length < 2) {
          KP.ui.toast('Isi nama dulu');
          return;
        }
        if (nomor.length < 10 || nomor.length > 13) {
          KP.ui.toast('Nomor HP harus 10–13 angka');
          return;
        }

        var sebelum = KP.normHp(p.hp);
        var sesudah = KP.normHp(hp);
        var sebelumnyaTerhubung = !pemberi && !!KP.pekerjaSaya();
        var akanTerhubung = !pemberi && !!KP.pekerjaDenganHp(hp);

        if (!pemberi && KP.state.pemberi.terdaftar &&
            sesudah === KP.normHp(KP.state.pemberi.hp)) {
          KP.ui.toast('Nomor ini dipakai akun pemberi kerja. Pakai nomor lain.');
          return;
        }
        if (pemberi && KP.state.pekerja.terdaftar &&
            sesudah === KP.normHp(KP.state.pekerja.hp)) {
          KP.ui.toast('Nomor ini dipakai akun pekerja. Pakai nomor lain.');
          return;
        }

        if (!pemberi && sebelum !== sesudah && sebelumnyaTerhubung && !akanTerhubung) {
          close();
          KP.ui.sheet({
            title: 'Ganti nomor HP?',
            desc: 'Nomor baru belum cocok dengan catatan pemberi kerja.',
            body: '<div class="notice notice--red">' +
              '<svg class="icon" aria-hidden="true"><use href="#ic-alert"></use></svg>' +
              '<span><strong>Tautan akun akan terputus.</strong> Jadwal dan upah tidak akan muncul ' +
              'sampai pemberi kerja memakai nomor baru ini.</span></div>',
            primary: 'Simpan nomor baru',
            secondary: 'Batal',
            onPrimary: function (o, c) {
              c();
              simpanData(nama, hp, panggilan, usaha);
              KP.ui.toast('Nomor baru tersimpan. Tautan terputus sampai pemberi kerja memakai nomor ini.');
            }
          });
          return;
        }

        close();
        simpanData(nama, hp, panggilan, usaha);

        if (!pemberi && sebelum !== sesudah && !akanTerhubung) {
          KP.ui.toast('Nomor tersimpan. Akun belum cocok dengan catatan pemberi kerja.');
        } else if (!pemberi && akanTerhubung) {
          KP.ui.toast('Data akun tersimpan dan terhubung');
        } else {
          KP.ui.toast(pemberi ? 'Data usaha tersimpan' : 'Data akun tersimpan');
        }
      }
    });
  }

  render();
})();
