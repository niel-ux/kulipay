/* =========================================================
   KuliPay — ui.js
   Ikon, header, navigasi bawah, toast, sheet, PIN, mode suara.
   ========================================================= */
(function (global) {
  'use strict';

  var KP = global.KP;
  if (!KP) return;

  /* ---------- Ikon (stroke, mengikuti gaya tangkapan layar) ---------- */
  var ICONS = {
    home: '<path d="M3 10.7 12 3l9 7.7V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1z"/>',
    tabungan: '<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/><path d="M4 11.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
    bantuan: '<circle cx="12" cy="12" r="9.2"/><path d="M9.2 9.2a2.9 2.9 0 0 1 5.6 1c0 1.9-2.8 2.3-2.8 4"/><path d="M12 17.2h.01"/>',
    calendar: '<rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M8 2.5v4M16 2.5v4M3 9.5h18"/>',
    wallet: '<path d="M3.5 8.5A2.5 2.5 0 0 1 6 6h12.5A2.5 2.5 0 0 1 21 8.5v9a2.5 2.5 0 0 1-2.5 2.5H6a2.5 2.5 0 0 1-2.5-2.5z"/><path d="M3.5 9h17.5"/><path d="M16 14.5h2"/>',
    send: '<path d="M21.5 2.5 10.8 13.2"/><path d="M21.5 2.5 14.8 21.5l-4-8.3-8.3-4z"/>',
    pin: '<path d="M20 10.5c0 5.5-8 11.5-8 11.5S4 16 4 10.5a8 8 0 1 1 16 0z"/><circle cx="12" cy="10.5" r="2.8"/>',
    back: '<path d="M19 12H5"/><path d="m11.5 18.5-6.5-6.5 6.5-6.5"/>',
    right: '<path d="m9 5.5 6.5 6.5L9 18.5"/>',
    down: '<path d="m5.5 9 6.5 6.5L18.5 9"/>',
    clock: '<circle cx="12" cy="12" r="9.2"/><path d="M12 7.2V12l3.2 2"/>',
    check: '<path d="m4.5 12.5 5 5L19.5 7"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    speaker: '<path d="M11 5.5 6.5 9.5H2.5v5h4l4.5 4z"/><path d="M15 9a4 4 0 0 1 0 6"/><path d="M17.8 6.2a8 8 0 0 1 0 11.6"/>',
    phone: '<path d="M21.5 16.9v2.6a2 2 0 0 1-2.2 2 19.5 19.5 0 0 1-8.5-3 19.2 19.2 0 0 1-5.9-5.9 19.5 19.5 0 0 1-3-8.6A2 2 0 0 1 3.9 2h2.6a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L7.6 9.8a16 16 0 0 0 6 6l1.1-1.1a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.8 2z"/>',
    chat: '<path d="M21 14.5a2.5 2.5 0 0 1-2.5 2.5H8l-5 4V5.5A2.5 2.5 0 0 1 5.5 3h13A2.5 2.5 0 0 1 21 5.5z"/>',
    shield: '<path d="M12 21.5s8-3.6 8-9.5V5.4L12 2.5 4 5.4V12c0 5.9 8 9.5 8 9.5z"/><path d="m9 11.8 2.2 2.2 4-4.2"/>',
    lock: '<rect x="4" y="10.5" width="16" height="10.5" rx="2.5"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/><path d="M12 15v2"/>',
    alert: '<circle cx="12" cy="12" r="9.2"/><path d="M12 7.5v5.2"/><path d="M12 16.5h.01"/>',
    ban: '<circle cx="12" cy="12" r="9.2"/><path d="m5.5 5.5 13 13"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 5a3.5 3.5 0 0 1 0 6.9"/><path d="M18 20a6.5 6.5 0 0 0-3-5.5"/>',
    bank: '<path d="M3 21h18"/><path d="M5 21V9.5L12 4l7 5.5V21"/><path d="M9.5 21v-6h5v6"/>',
    qris: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M14 14h3v3h-3zM20 14h1v1h-1zM14 20h1v1h-1zM18 20h3v1h-3z"/>',
    receipt: '<path d="M5 3v18l3-2 2 2 2-2 2 2 3-2V3l-3 2-2-2-2 2-2-2z"/><path d="M9 8h6M9 12h6"/>',
    trend: '<path d="m21 7-8 8-4-4-6 6"/><path d="M15 7h6v6"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    eye: '<path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.8"/>',
    info: '<circle cx="12" cy="12" r="9.2"/><path d="M12 11v5.5"/><path d="M12 7.6h.01"/>',
    phone2: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18.5h2"/>'
  };

  var NAV = {
    pekerja: [
      { id: 'beranda', label: 'Beranda', icon: 'home', href: 'beranda.html' },
      { id: 'tabungan', label: 'Tabungan', icon: 'tabungan', href: 'tabungan.html' },
      { id: 'bantuan', label: 'Bantuan', icon: 'bantuan', href: 'bantuan.html' }
    ],
    pemberi: [
      { id: 'beranda', label: 'Beranda', icon: 'home', href: 'beranda.html' },
      { id: 'tabungan', label: 'Tabungan', icon: 'tabungan', href: 'tabungan.html' },
      { id: 'bantuan', label: 'Bantuan', icon: 'bantuan', href: 'bantuan.html' }
    ]
  };

  function injectSprite() {
    if (document.getElementById('kp-sprite')) return;
    var svg = '<svg id="kp-sprite" xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false">';
    Object.keys(ICONS).forEach(function (name) {
      svg += '<symbol id="ic-' + name + '" viewBox="0 0 24 24">' + ICONS[name] + '</symbol>';
    });
    svg += '</svg>';
    document.body.insertAdjacentHTML('afterbegin', svg);
  }

  function renderAppbar() {
    document.querySelectorAll('.appbar').forEach(function (el) {
      var title = el.dataset.title || '';
      var back = el.dataset.back || '';
      var roleLabel = el.dataset.role || (KP.role === 'pemberi' ? 'Pemberi kerja' : 'Pekerja');
      var html = '';
      if (back) {
        html += '<a class="icon-btn" href="' + back + '" aria-label="Kembali">' +
          '<svg class="icon" aria-hidden="true"><use href="#ic-back"></use></svg></a>';
      }
      html += '<h1>' + title + '</h1>' +
        '<a class="role-badge role-badge--link" href="profil.html" aria-label="Buka profil ' + roleLabel + '">' +
          roleLabel +
          '<svg class="icon" aria-hidden="true"><use href="#ic-right"></use></svg>' +
        '</a>';
      el.innerHTML = html;
    });
  }

  function renderTabbar() {
    document.querySelectorAll('.tabbar').forEach(function (el) {
      var active = el.dataset.active || '';
      var items = NAV[KP.role] || NAV.pekerja;
      el.innerHTML = items.map(function (it) {
        var on = it.id === active;
        return '<a class="tab' + (on ? ' active' : '') + '" href="' + it.href + '"' +
          (on ? ' aria-current="page"' : '') + '>' +
          '<svg class="icon" aria-hidden="true"><use href="#ic-' + it.icon + '"></use></svg>' +
          '<span>' + it.label + '</span></a>';
      }).join('');
    });
  }

  /* ---------- Toast ---------- */
  var toastEl = null;
  var toastTimer = null;

  function toast(message) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('show');
    }, 2800);
  }

  /* ---------- Sheet bawah ---------- */
  var FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

  function focusPertama(overlay) {
    var el = overlay.querySelector('input:not([type="hidden"]),textarea,select,button');
    if (el) el.focus();
  }

  function sheet(opts) {
    opts = opts || {};
    var overlay = document.createElement('div');
    overlay.className = 'overlay open';
    var sebelumnya = document.activeElement;
    overlay.innerHTML =
      '<div class="sheet" role="dialog" aria-modal="true" aria-label="' + (opts.title || '') + '">' +
        '<div class="sheet-grab"></div>' +
        '<h2>' + (opts.title || '') + '</h2>' +
        (opts.desc ? '<p class="sub">' + opts.desc + '</p>' : '') +
        '<div class="sheet-body">' + (opts.body || '') + '</div>' +
        '<div class="sheet-actions">' +
          (opts.primary ? '<button class="btn btn--primary" data-primary>' + opts.primary + '</button>' : '') +
          '<button class="btn btn--soft" data-close>' + (opts.secondary || 'Tutup') + '</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(overlay);

    var sudahTutup = false;
    function close() {
      if (sudahTutup) return;
      sudahTutup = true;
      overlay.remove();
      document.removeEventListener('keydown', onKey);
      if (sebelumnya && document.contains(sebelumnya) && typeof sebelumnya.focus === 'function') {
        sebelumnya.focus();
      }
      if (opts.onClose) opts.onClose();
    }
    function onKey(e) {
      if (e.key === 'Escape') { close(); return; }
      if (e.key !== 'Tab') return;
      var items = Array.prototype.slice.call(overlay.querySelectorAll(FOCUSABLE))
        .filter(function (el) { return el.offsetParent !== null; });
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener('keydown', onKey);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) close();
    });
    var closeBtn = overlay.querySelector('[data-close]');
    if (closeBtn) closeBtn.addEventListener('click', close);
    var primary = overlay.querySelector('[data-primary]');
    if (primary && opts.onPrimary) primary.addEventListener('click', function () {
      opts.onPrimary(overlay, close);
    });
    if (opts.onMount) opts.onMount(overlay, close);
    if (opts.autofocus !== false) setTimeout(function () { focusPertama(overlay); }, 30);

    return { el: overlay, close: close, body: overlay.querySelector('.sheet-body') };
  }

  /* ---------- PIN 6 angka ---------- */
  function pin(opts) {
    opts = opts || {};
    var overlay = document.createElement('div');
    overlay.className = 'overlay open';
    var sebelumnya = document.activeElement;
    var boxes = '';
    for (var i = 0; i < 6; i++) {
      boxes += '<input type="password" inputmode="numeric" maxlength="1" aria-label="Angka PIN ke-' + (i + 1) + '">';
    }
    overlay.innerHTML =
      '<div class="sheet" role="dialog" aria-modal="true" aria-label="Masukkan PIN">' +
        '<div class="sheet-grab"></div>' +
        '<h2>' + (opts.title || 'Masukkan PIN') + '</h2>' +
        '<p class="sub">' + (opts.desc || '6 angka. Jangan bagikan PIN kepada siapa pun.') + '</p>' +
        '<div class="otp otp--pin">' + boxes + '</div>' +
        '<div class="sheet-actions">' +
          '<button class="btn btn--primary" data-submit>Konfirmasi</button>' +
          '<button class="btn btn--soft" data-close>Batal</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(overlay);

    var inputs = Array.prototype.slice.call(overlay.querySelectorAll('input'));

    var sudahTutup = false;
    function close() {
      if (sudahTutup) return;
      sudahTutup = true;
      overlay.remove();
      document.removeEventListener('keydown', onKey);
      if (sebelumnya && document.contains(sebelumnya) && typeof sebelumnya.focus === 'function') {
        sebelumnya.focus();
      }
    }
    function onKey(e) {
      if (e.key === 'Escape') { close(); return; }
      if (e.key !== 'Tab') return;
      var items = Array.prototype.slice.call(overlay.querySelectorAll(FOCUSABLE));
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener('keydown', onKey);

    function submit() {
      var value = inputs.map(function (x) { return x.value; }).join('');
      if (value.length !== 6) {
        toast('PIN harus 6 angka');
        return;
      }
      close();
      if (opts.onSuccess) opts.onSuccess(value);
    }

    inputs.forEach(function (inp, idx) {
      inp.addEventListener('input', function () {
        inp.value = inp.value.replace(/\D/g, '').slice(-1);
        if (inp.value && idx < inputs.length - 1) inputs[idx + 1].focus();
      });
      inp.addEventListener('keydown', function (e) {
        if (e.key === 'Backspace' && !inp.value && idx > 0) inputs[idx - 1].focus();
        if (e.key === 'Enter') submit();
      });
      inp.addEventListener('paste', function (e) {
        e.preventDefault();
        var text = (e.clipboardData || window.clipboardData).getData('text') || '';
        var digits = text.replace(/\D/g, '').slice(0, 6).split('');
        digits.forEach(function (d, j) {
          if (inputs[j]) inputs[j].value = d;
        });
        var next = Math.min(digits.length, inputs.length - 1);
        inputs[next].focus();
      });
    });

    overlay.querySelector('[data-submit]').addEventListener('click', submit);
    overlay.querySelector('[data-close]').addEventListener('click', close);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) close();
    });
    setTimeout(function () { inputs[0].focus(); }, 60);
  }

  /* ---------- Mode suara ---------- */
  function speak(text) {
    if (!('speechSynthesis' in window)) {
      bacaTeks(text, 'Mode suara belum didukung peramban ini.');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'id-ID';
      u.rate = 0.95;
      u.onerror = function () {
        bacaTeks(text, 'Suara bahasa Indonesia tidak tersedia.');
      };
      window.speechSynthesis.speak(u);
      toast('Membacakan…');
    } catch (e) {
      bacaTeks(text, 'Mode suara belum didukung peramban ini.');
    }
  }

  function bacaTeks(text, alasan) {
    sheet({
      title: 'Bacaan saldo',
      desc: alasan + ' Berikut teksnya.',
      body: '<p class="h3" style="line-height:1.5">' + text + '</p>',
      secondary: 'Tutup'
    });
  }

  /* ---------- Struk / bukti transaksi ---------- */
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function bagikan(teks, judul) {
    if (navigator.share) {
      navigator.share({ title: judul || 'KuliPay', text: teks }).catch(function () {});
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(teks).then(function () {
        toast('Teks bukti disalin');
      }).catch(function () {
        toast('Bukti siap dibagikan');
      });
      return;
    }
    toast('Bukti siap dibagikan');
  }

  function struk(tx) {
    if (!tx) return;
    var waktu = tx.iso ? KP.waktu(tx.iso) : (tx.tanggal || '');
    var baris = [['Keterangan', tx.judul]];
    if (tx.penerima) baris.push(['Penerima', tx.penerima]);
    if (tx.pengirim) baris.push(['Pengirim', tx.pengirim]);
    if (tx.metode) baris.push(['Metode', tx.metode]);
    if (tx.jumlahPekerja) baris.push(['Jumlah pekerja', tx.jumlahPekerja + ' orang']);
    if (tx.upah) baris.push(['Upah', KP.rupiah(tx.upah)]);
    if (tx.biaya) baris.push(['Biaya', KP.rupiah(tx.biaya)]);
    if (tx.status) baris.push(['Status', tx.status]);
    baris.push(['Waktu', waktu]);
    if (tx.catatan) baris.push(['Catatan', tx.catatan]);

    var isi =
      '<div class="receipt">' +
        '<p class="small" style="letter-spacing:.4px">' + esc(tx.ref || 'BUKTI TRANSAKSI') + '</p>' +
        '<p class="saldo-amount" style="font-size:30px;letter-spacing:-1px;margin:6px 0 2px">' +
          KP.rupiah(tx.nominal) + '</p>' +
        '<p class="small">' + (tx.tipe === 'masuk' ? 'Uang masuk' : 'Uang keluar') + '</p>' +
        '<div class="kv" style="margin-top:10px">' +
          baris.map(function (b) {
            return '<div class="kv-row"><span>' + b[0] + '</span><span>' + esc(b[1]) + '</span></div>';
          }).join('') +
        '</div>' +
      '</div>';

    var teks = 'KuliPay · ' + (tx.ref || '') + '\n' +
      (tx.tipe === 'masuk' ? 'Masuk' : 'Keluar') + ': ' + KP.rupiah(tx.nominal) + '\n' +
      tx.judul + '\n' + waktu;

    sheet({
      title: 'Bukti transaksi',
      desc: 'Tunjukkan atau bagikan bukti ini bila diperlukan.',
      body: isi + '<button class="btn btn--soft" id="bagi-struk">Bagikan bukti</button>',
      primary: 'Salin teks',
      secondary: 'Tutup',
      onMount: function (overlay) {
        var bagi = overlay.querySelector('#bagi-struk');
        if (bagi) bagi.addEventListener('click', function () { bagikan(teks, 'Bukti KuliPay'); });
      },
      onPrimary: function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(teks).then(function () {
            toast('Bukti transaksi disalin');
          }).catch(function () {
            toast('Bukti: ' + KP.rupiah(tx.nominal) + ' · ' + (tx.ref || ''));
          });
        } else {
          toast('Bukti: ' + KP.rupiah(tx.nominal) + ' · ' + (tx.ref || ''));
        }
      }
    });
  }

  /* ---------- Status proses singkat ---------- */
  function proses(label, fn) {
    var overlay = document.createElement('div');
    overlay.className = 'overlay open';
    overlay.innerHTML =
      '<div class="sheet center" role="status" aria-live="polite">' +
        '<div class="spinner" aria-hidden="true"></div>' +
        '<p class="h3" style="margin-top:12px">' + (label || 'Memproses…') + '</p>' +
        '<p class="sub">Mohon tunggu sebentar.</p>' +
      '</div>';
    document.body.appendChild(overlay);
    setTimeout(function () {
      overlay.remove();
      if (fn) fn();
    }, 550);
  }

  function inisial(nama) {
    return String(nama || '?').split(' ').filter(Boolean).slice(0, 2)
      .map(function (w) { return w.charAt(0); }).join('').toUpperCase();
  }

  function overlayOpen() {
    return !!document.querySelector('.overlay.open');
  }

  function terapkanPengaturan() {
    var set = (KP.state && KP.state.pengaturan) || {};
    document.documentElement.classList.toggle('teks-besar', !!set.teksBesar);
  }

  /* ---------- Input angka saja ---------- */
  function digitsOnly(input) {
    input.setAttribute('inputmode', 'numeric');
    input.addEventListener('input', function () {
      var clean = input.value.replace(/\D/g, '');
      if (input.value !== clean) input.value = clean;
    });
  }

  function init() {
    injectSprite();
    terapkanPengaturan();
    renderAppbar();
    renderTabbar();
    if (KP.penyimpananGagal) {
      setTimeout(function () {
        toast('Penyimpanan perangkat tidak tersedia. Data hanya bertahan selama tab terbuka.');
      }, 700);
    }
  }

  KP.ui = {
    icons: ICONS,
    toast: toast,
    sheet: sheet,
    pin: pin,
    speak: speak,
    struk: struk,
    bagikan: bagikan,
    proses: proses,
    inisial: inisial,
    overlayOpen: overlayOpen,
    terapkanPengaturan: terapkanPengaturan,
    digitsOnly: digitsOnly,
    esc: esc,
    init: init,
    qs: function (sel, root) { return (root || document).querySelector(sel); },
    qsa: function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
