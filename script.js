let data = [];
let total = 0;

// Set harga otomatis dari option
function setHarga() {
  const barangSelect = document.getElementById("barang");
  const hargaInput = document.getElementById("harga");

  const selected = barangSelect.options[barangSelect.selectedIndex];
  const harga = selected.getAttribute("data-harga");

  hargaInput.value = harga ? harga : "";
}

// Tambah barang ke tabel
function tambahBarang() {
  const barang = document.getElementById("barang").value;
  const harga = parseInt(document.getElementById("harga").value);
  const qty = parseInt(document.getElementById("qty").value);

  if (!barang || isNaN(harga) || isNaN(qty) || qty <= 0) {
    alert("Isi data dengan benar!");
    return;
  }

  const subtotal = harga * qty;
  total += subtotal;

  data.push({ barang, harga, qty, subtotal });

  const list = document.getElementById("list");
  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${barang}</td>
    <td>${harga}</td>
    <td>${qty}</td>
    <td>${subtotal}</td>
    <td><button onclick="hapusBarang(this, ${subtotal})">X</button></td>
  `;

  list.appendChild(row);

  updateTotal();
  resetInput();
}

// Hapus barang
function hapusBarang(btn, subtotal) {
  const row = btn.parentElement.parentElement;
  row.remove();

  total -= subtotal;
  if (total < 0) total = 0;

  updateTotal();
}

// Update total + grand total
function updateTotal() {
  document.getElementById("total").innerText = total;

  let grand = total;

  // Diskon
  const diskon = parseFloat(document.getElementById("diskon").value) || 0;
  if (diskon > 0) {
    grand -= grand * (diskon / 100);
  }

  // PPN
  const ppn = document.getElementById("ppn").checked;
  if (ppn) {
    grand += grand * 0.11;
  }

  document.getElementById("grandTotal").innerText = Math.round(grand);

  hitungKembalian();
}

// Hitung kembalian
function hitungKembalian() {
  const bayar = parseInt(document.getElementById("bayar").value) || 0;
  const grand = parseInt(document.getElementById("grandTotal").innerText) || 0;

  const kembali = bayar - grand;
  document.getElementById("kembalian").innerText = kembali >= 0 ? kembali : 0;
}

// Reset input kiri
function resetInput() {
  document.getElementById("barang").value = "";
  document.getElementById("harga").value = "";
  document.getElementById("qty").value = "";
}

// Reset semua
function reset() {
  if (!confirm("Yakin mau reset?")) return;

  data = [];
  total = 0;

  document.getElementById("list").innerHTML = "";
  document.getElementById("total").innerText = 0;
  document.getElementById("grandTotal").innerText = 0;
  document.getElementById("bayar").value = "";
  document.getElementById("kembalian").innerText = 0;
  document.getElementById("diskon").value = 0;
  document.getElementById("ppn").checked = false;

  resetInput();
}

// Cetak struk
function cetakStruk() {
  if (data.length === 0) {
    alert("Belum ada transaksi!");
    return;
  }

  let struk = `
=== STRUK PEMBELIAN ===

`;

  data.forEach(item => {
    struk += `${item.barang} x${item.qty} = Rp ${item.subtotal}\n`;
  });

  struk += `\nTotal: Rp ${total}`;

  const diskon = parseFloat(document.getElementById("diskon").value) || 0;
  if (diskon > 0) {
    struk += `\nDiskon: ${diskon}%`;
  }

  if (document.getElementById("ppn").checked) {
    struk += `\nPPN: 11%`;
  }

  const grand = document.getElementById("grandTotal").innerText;
  const bayar = document.getElementById("bayar").value;
  const kembali = document.getElementById("kembalian").innerText;

  struk += `
Grand Total: Rp ${grand}
Bayar: Rp ${bayar}
Kembalian: Rp ${kembali}

Terima kasih!
`;

  const win = window.open("", "", "width=300,height=500");
  win.document.write("<pre>" + struk + "</pre>");
  win.print();
}

// Event tambahan (biar otomatis update)
document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("diskon").addEventListener("input", updateTotal);
  document.getElementById("ppn").addEventListener("change", updateTotal);
});