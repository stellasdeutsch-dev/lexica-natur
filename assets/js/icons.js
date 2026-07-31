/* ============================================================
   IN DER NATUR — иконографика полевого определителя.
   Штриховые SVG 32×32, currentColor, без внешних файлов.
   ============================================================ */
(function (root) {
'use strict';

const FIR = 'M0 0 L-3 5 L-1.5 5 L-4 9 L-2 9 L-5 13 L5 13 L2 9 L4 9 L1.5 5 L3 5 Z';
const fir = (x, y, s) => '<path transform="translate(' + x + ',' + y + ') scale(' + s + ')" d="' + FIR + '"/>';
const dot = (x, y, r) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="currentColor" stroke="none"/>';

const I = {

/* --- ландшафт --- */
wald: '<path d="M2 28h28"/>' + fir(9, 9, .85) + fir(17, 4, 1.15) + fir(25, 11, .7),
berg: '<path d="M1 28 12 7l6 11 4-7 8 17z"/><path d="M8.5 15.5 12 18l3.5-2.5M20 16l2 1.5 2-1.5"/>',
huegel: '<path d="M1 27c5-9 10-11 14-6s7 8 16 5"/><path d="M1 27h30"/><circle cx="24" cy="8" r="3.5"/>',
tal: '<path d="M1 9 12 27h8L31 9"/><path d="M12 27c1-7 3-11 4-16M20 27c-1-7-3-11-4-16"/>',
hoehle: '<path d="M2 28 6 13l7-6 10 1 7 8 4 12z"/><path d="M11 28a6 8 0 0 1 11 0z" fill="currentColor" stroke="none" opacity=".85"/>',
see: '<path d="M2 15 10 5l5 6 3-3 12 7"/><ellipse cx="16" cy="22" rx="13" ry="6"/><path d="M7 20h5M18 24h6M11 25h4"/>',
fluss: '<path d="M5 2c4 7 0 10 3 14s0 8 1 14M27 2c-4 7 0 10-3 14s0 8-1 14"/><path d="M14 8c3 5 0 8 2 12"/>',
wasserfall: '<path d="M3 5h9v23M29 5h-9v23"/><path d="M13 6v14M16 6v14M19 6v14"/><path d="M9 24c3-3 5 2 7 0s4 3 7 0"/>',
wiese: '<path d="M1 24h30"/><path d="M5 24c1-5 2-7 4-9M11 24c0-6 1-9 3-11M19 24c1-6 3-8 5-10M25 24c0-4 1-6 3-8"/><circle cx="9" cy="13" r="1.6"/><circle cx="22" cy="12" r="1.6"/>',
feld: '<path d="M1 18h30"/><path d="M4 29 9 18M12 29l3-11M20 29l1-11M28 29l-1-11"/><circle cx="24" cy="9" r="4"/>',
weg: '<path d="M8 30c1-9 5-11 6-17s-3-7-3-11"/><path d="M24 30c-1-10-5-12-6-18s3-6 3-10"/><path d="M13 26h6M14 19h5M15 12h3"/>',
kueste: '<path d="M1 20c7-5 12-4 16-1"/><path d="M1 25c3-2 5 2 8 0s5 2 8 0 5 2 8 0 5 2 6 1"/><path d="M1 29c3-2 5 2 8 0s5 2 8 0 5 2 8 0 5 2 6 1"/><circle cx="24" cy="8" r="4"/>',

/* --- растения --- */
baum: '<path d="M16 30v-8"/><circle cx="16" cy="13" r="8.5"/><path d="M16 22l-4.5-4.5M16 18l4.5-4.5"/>',
blatt: '<path d="M5 27C5 15 13 5 27 5c0 13-9 22-22 22z"/><path d="M5 27 25 7"/><path d="M11 21l-1.5-4.5M16 16l-1.5-4.5M20 12l4.5-1.5M15 17l4.5-1.5"/>',
blume: '<circle cx="16" cy="10" r="2.8"/><circle cx="16" cy="5" r="3"/><circle cx="21" cy="10" r="3"/><circle cx="16" cy="15" r="3"/><circle cx="11" cy="10" r="3"/><path d="M16 18v12"/><path d="M16 24c-4 0-6-3-6-3s4-1.5 6 3z"/>',
gras: '<path d="M2 29h28"/><path d="M6 29c1-7 3-10 5-12M12 29c0-9 2-13 4-16M19 29c1-8 3-11 6-13M25 29c-1-6 0-9 2-11"/>',
busch: '<path d="M2 29h28"/><path d="M16 29v-9"/><circle cx="11" cy="17" r="6"/><circle cx="21" cy="17" r="6"/><circle cx="16" cy="12" r="6.5"/>',
pilz: '<path d="M4 17a12 9 0 0 1 24 0z"/><path d="M12 17v8a4 4 0 0 0 8 0v-8"/>' + dot(11, 12, 1.5) + dot(19, 10.5, 2) + dot(23, 14, 1.3),
wurzel: '<path d="M12 3h8v11h-8z"/><path d="M16 14v14"/><path d="M16 18c-4 0-7 3-8 8M16 18c4 0 7 3 8 8M16 23c-2 1-3 3-3 6M16 23c2 1 3 3 3 6"/>',
ast: '<path d="M3 27C10 23 17 18 29 6"/><path d="M13 19l-1.5-7M20 12l7-1.5M17 15l-6 2.5M23 9l-1.5-6"/>',
zapfen: '<path d="M16 4c5.5 3.5 8 8 8 12.5S20 28 16 28s-8-6.5-8-11.5S10.5 7.5 16 4z"/><path d="M8.5 13h15M9 18.5h14M11 24h10M16 4v24"/>',
moos: '<path d="M2 27c2-7 7-10 14-10s12 3 14 10z"/><path d="M9 19v-5M16 17v-7M23 19v-5"/>' + dot(9, 13, 1.6) + dot(16, 9, 1.8) + dot(23, 13, 1.6),
beere: '<circle cx="11" cy="21" r="5.5"/><circle cx="21" cy="22" r="4.5"/><path d="M11 15.5V6M21 17.5V9"/><path d="M11 9c-4.5 0-7-2.5-7-2.5S8 3 11 7z"/>',

/* --- животные --- */
vogel: '<circle cx="20" cy="11" r="4.5"/><path d="M24.5 10 30 8.5l-5 3"/><path d="M17 14.5C10 16 6.5 19 6.5 22.5S11 28 15 27l7-2.5"/><path d="M7 22 2 25l6-.5"/><path d="M14 27.5V30M18.5 26.5V30"/>' + dot(21, 10, .9),
fisch: '<path d="M9 16c4.5-6.5 13-7.5 18-2 2 2 3 2 5 2-2 0-3 0-5 2-5 5.5-13.5 4.5-18-2z"/><path d="M9 16 3 10v12z"/><path d="M17 10v3M17 19v3"/>' + dot(24, 14, 1),
hirsch: '<path d="M11 15c0-4.5 2-7 5-7s5 2.5 5 7v3.5c0 3.5-2 6-5 6s-5-2.5-5-6z"/><path d="M11.5 12 6 6M8.5 8.5 3.5 9M6 6 7 1M20.5 12 26 6M23.5 8.5l5 .5M26 6l-1-5"/>' + dot(13.5, 15, 1) + dot(18.5, 15, 1) + '<path d="M16 20l-2-2h4z"/>',
fuchs: '<path d="M16 29 5.5 14 9 4l5.5 5h3L23 4l3.5 10z"/><path d="M13 21h6l-3 5.5z"/>' + dot(12, 16, 1.1) + dot(20, 16, 1.1),
wolf: '<path d="M16 30 6 17l1-9 6 5h6l6-5 1 9z"/><path d="M12.5 21h7L16 27z"/>' + dot(12, 16, 1.1) + dot(20, 16, 1.1),
baer: '<circle cx="16" cy="18" r="9.5"/><circle cx="7.5" cy="8.5" r="4"/><circle cx="24.5" cy="8.5" r="4"/><ellipse cx="16" cy="22" rx="5" ry="4"/>' + dot(12, 15.5, 1.1) + dot(20, 15.5, 1.1) + dot(16, 20, 1.5),
eichhoernchen: '<path d="M13 29c-4 0-6-2.5-6-5.5S9 18 11 17c.5-3.5 2.5-6 5-6s4.5 2 4.5 4.5c0 1.5-.5 2.5-1.5 3.5l-2 2v8z"/><path d="M19 29c7-1.5 9-7 6.5-12S18 11.5 16 14"/>' + dot(15, 14, 1),
biene: '<ellipse cx="16" cy="19" rx="6" ry="8.5"/><path d="M10.5 15.5h11M10 20h12M11.5 24.5h9"/><circle cx="16" cy="8" r="3"/><path d="M14 5.5 12 2M18 5.5 20 2"/><path d="M10 13C4.5 9 2.5 12.5 5 15.5s6 .5 5-2.5zM22 13c5.5-4 7.5-.5 5 2.5s-6 .5-5-2.5z"/>',
schmetterling: '<path d="M16 8v17"/><path d="M16 13C12.5 6 4.5 6.5 4 12.5S9.5 22 16 18M16 13c3.5-7 11.5-6.5 12-.5S22.5 22 16 18"/><path d="M16 8 13.5 3M16 8l2.5-5"/>',
ameise: '<circle cx="8" cy="16" r="3.2"/><ellipse cx="15.5" cy="16" rx="3.2" ry="2.6"/><ellipse cx="24" cy="16" rx="4.5" ry="3.6"/><path d="M13 13.5 15 7M12 18.5 13 25M18 13 19 7M18 19l1 6M22 13l-1-6M22 19l-1 6"/><path d="M6.5 13.5 4 9M9.5 13.5 11 9"/>',
eule: '<path d="M7.5 14c0-5.5 4-9.5 8.5-9.5s8.5 4 8.5 9.5v7c0 4.5-4 7.5-8.5 7.5s-8.5-3-8.5-7.5z"/><circle cx="12" cy="14" r="3.2"/><circle cx="20" cy="14" r="3.2"/>' + dot(12, 14, 1.1) + dot(20, 14, 1.1) + '<path d="M16 16.5 14.5 19h3z"/><path d="M8 8 6 3.5 10.5 6M24 8l2-4.5L21.5 6"/>',

/* --- стихии --- */
sonne: '<circle cx="16" cy="16" r="7"/><path d="M16 2v4M16 26v4M2 16h4M26 16h4M6.2 6.2l2.8 2.8M23 23l2.8 2.8M25.8 6.2 23 9M9 23l-2.8 2.8"/>',
wind: '<path d="M2 11h16a4 4 0 1 0-4-4M2 21h20a4 4 0 1 1-4 4M2 16h11"/>',
wolke: '<path d="M9 25a6.5 6.5 0 0 1 .5-13 8.5 8.5 0 0 1 15.5-2 5.5 5.5 0 0 1 1 15z"/>',
feuer: '<path d="M16 29c-5.5 0-9-3.5-9-8 0-5.5 5.5-6.5 5.5-12 0 0 5.5 2 5.5 7.5 1-2 1.5-3 1.5-5 3.5 2.5 5 5.5 5 9.5 0 4.5-3 8-8.5 8z"/>',
stein: '<path d="M5 24c-2-6 3-13 10-13s12 5 11.5 12c-.5 3-4.5 4-10.5 4s-9.5-1-11-3z"/><path d="M11 16c2.5-1.5 6-1 8 1.5"/>',
fels: '<path d="M4 28 9 12l7-5 9 8 3 13z"/><path d="M9 12l7 6 9-3M16 18v10"/>',
erde: '<path d="M2 19c4.5-4.5 10-6.5 14-6.5s9.5 2 14 6.5"/><path d="M2 19v9h28v-9"/><path d="M8 23h4M16 23h3M22 23h3"/><path d="M16 12.5V6"/><path d="M16 9c-3.5 0-5-2.5-5-2.5s3.5-1.5 5 2.5z"/>',
wasser: '<path d="M2 10c3.5-2.5 5.5 2.5 9 0s5.5 2.5 9 0 5.5 2.5 9 0M2 17c3.5-2.5 5.5 2.5 9 0s5.5 2.5 9 0 5.5 2.5 9 0M2 24c3.5-2.5 5.5 2.5 9 0s5.5 2.5 9 0 5.5 2.5 9 0"/>',
himmel: '<path d="M2 24h28"/><path d="M7 15a4.5 4.5 0 0 1 .5-9 6 6 0 0 1 11-1.5 4 4 0 0 1 .5 10.5z"/><circle cx="25" cy="18" r="3.5"/>',

/* --- снаряжение --- */
rucksack: '<path d="M7 11h18v18H7z"/><path d="M12 11V7.5a4 4 0 0 1 8 0V11"/><path d="M7 18h18"/><path d="M12.5 21h7v6h-7z"/>',
zelt: '<path d="M2 28 16 5l14 23z"/><path d="M16 5v23"/><path d="M11.5 28 16 18l4.5 10"/>',
karte: '<path d="M2 8 12 4.5 20 8l10-3.5v19L20 27l-8-3.5L2 27z"/><path d="M12 4.5v19M20 8v19"/>',
kompass: '<circle cx="16" cy="16" r="12.5"/><path d="M21.5 10.5 18 18l-7.5 3.5L14 14z"/>' + dot(16, 16, 1.1) + '<path d="M16 1.5v3"/>',
fernglas: '<circle cx="9.5" cy="20.5" r="7"/><circle cx="22.5" cy="20.5" r="7"/><path d="M13 15V6H6.5v9M26 15V6h-6.5v9"/><path d="M14.5 19.5h3"/>',
lagerfeuer: '<path d="M16 21c-3.5 0-5-2-5-4.5 0-3.5 3.5-3.5 3.5-8 0 0 3.5 1.5 3.5 5 1-1.5 1.5-2.5 1.5-4 2.5 2 3.5 4.5 3.5 7 0 3-2.5 4.5-6.5 4.5z"/><path d="M4 28 28 23M28 28 4 23"/>',
stiefel: '<path d="M9 3h7v14c0 3.5 2.5 4.5 7 6l6 2.5V29H9z"/><path d="M9 23h20"/>',
flasche: '<path d="M12.5 3h7v5l3 4.5V29H9.5V12.5l3-4.5z"/><path d="M9.5 17h13"/>',
spur: '<ellipse cx="10" cy="13" rx="3.2" ry="5" transform="rotate(-14 10 13)"/><ellipse cx="21" cy="22" rx="3.2" ry="5" transform="rotate(-14 21 22)"/>' + dot(7.5, 6.5, 1.2) + dot(11, 5.5, 1.2) + dot(18.5, 15.5, 1.2) + dot(22, 14.5, 1.2),
korb: '<path d="M4 12h24l-3 17H7z"/><path d="M11 12a5 5 0 0 1 10 0"/><path d="M4.5 18h23"/>',
angel: '<path d="M3 5 23 22"/><path d="M23 22v3.5"/><path d="M23 25.5a3 3 0 1 1-3.5-3"/><path d="M2 29c3.5-2.5 5.5 2.5 9 0"/>',
lupe: '<circle cx="14" cy="14" r="9"/><path d="M20.5 20.5 29 29"/><path d="M11 10.5a5 5 0 0 0-2 3.5"/>'
};

const WRAP = '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.4" ' +
             'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';

root.Ico = {
  has: n => !!I[n],
  svg(n) { return WRAP + (I[n] || I.blatt) + '</svg>'; },
  el(n, cls) {
    const s = document.createElement('span');
    s.className = 'ico' + (cls ? ' ' + cls : '');
    s.innerHTML = root.Ico.svg(n);
    return s;
  },
  names: Object.keys(I)
};

})(window);
