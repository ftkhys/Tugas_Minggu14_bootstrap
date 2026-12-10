// js/ui.js — render kartu dan pengelolaan status (DOM modern)
const KELAS_STATUS = {
  loading: "alert alert-info",
  empty: "alert alert-secondary",
  success: "alert alert-success",
  error: "alert alert-danger",
};

export const formatRupiah = (angka) => "Rp" + angka.toLocaleString("id-ID");

export function aturStatus(elemen, pesan, state) {
  const galat = state === "error";
  elemen.hidden = false;              // baru ditampilkan setelah JS berjalan
  elemen.className = KELAS_STATUS[state] || "alert alert-info";
  elemen.textContent = pesan;
  elemen.dataset.state = state;       // bukti untuk pengujian
  elemen.setAttribute("role", galat ? "alert" : "status");
  elemen.setAttribute("aria-live", galat ? "assertive" : "polite");
}

export function bersihkanGrid(elemen) {
  elemen.replaceChildren();           // lebih aman daripada innerHTML = ""
}

/**
 * Membuat satu kartu dari <template>. Data pengguna ditulis dengan textContent,
 * bukan innerHTML, agar tidak menyuntikkan markup.
 */
export function kartuProduk(produk, template, saatDetail) {
  const frag = template.content.cloneNode(true);
  const kolom = frag.querySelector(".col-md-6");
  const kartu = frag.querySelector(".produk");

  kartu.dataset.id = String(produk.id);
  frag.querySelector(".card-title").textContent = produk.nama;
  frag.querySelector(".card-text").textContent =
    `Harga: ${formatRupiah(produk.harga)} · ${produk.kategori}`;
  frag.querySelector(".kategori").textContent = produk.kategori;

  const tombol = frag.querySelector(".detail");
  tombol.addEventListener("click", () => saatDetail(produk));
  return kolom;
}

export function sembunyikanDaftarStatik(elemen) {
  elemen.classList.add("d-none");     // Enhancement: konten dasar tetap ada di HTML
}
