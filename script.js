let total = 0;

function tambah(nama, harga) {
  const daftar = document.getElementById("daftar");
  const item = document.createElement("li");
  item.textContent = `${nama} - Rp${harga}`;
  daftar.appendChild(item);

  total += harga;
  document.getElementById("total").textContent = total;
}
