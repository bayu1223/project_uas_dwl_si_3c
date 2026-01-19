
const produk = {
  1: {
    nama: "Pova Tecno 7",
    des: "8 / 128",
    harga: "5.999.000",
    gambar: "Pova 7.jfif"
  },
  2: {
    nama: "Vivo V40 Lite 5G",
    des: "8 / 128",
    harga: "3.999.000",
    gambar: "Vivo v40.jfif"
  },
   3: {
    nama: "Samsung Galaxy S24 Ultra",
    des: "8 / 128",
    harga: "25.999.000",
    gambar: "Samsung Galaxy S24 Ultra Ad Poster.jfif"
  },
  13: {
    nama: "MSI GL65 GAMING",
    des: "8 / 512",
    harga: "6.000.000",
    gambar: "MSI GL65 GAMING.jfif"
  },
  14: {
    nama: "ASUS Vivobook Pro 16X OLED",
    des: "16 / 512",
    harga: "6.999.000",
    gambar: "Vivobook Pro.jfif"
  },
  15: {
    nama: "Acer Predator Helios 16",
    des: "8 / 512",
    harga: "9.999.000",
    gambar: "ACER PREDATOR HELIOS 16.jfif"
  }
};



const id = new URLSearchParams(window.location.search).get("id");

document.getElementById("namaProduk").innerText = produk[id].nama;
document.getElementById("desProduk").innerText = produk[id].des;
document.getElementById("hargaProduk").innerText =
  "Rp " + produk[id].harga;
document.getElementById("gambarProduk").src =
  "img/" + produk[id].gambar;
document.getElementById("totalHarga").innerText =
  "Rp " + produk[id].harga;



const params = new URLSearchParams(window.location.search);

const kategori = params.get("kategori");

const halamanKategori = {
  handphone: "handphone.html",
  tablet: "tablet.html",
  laptop: "laptop.html"
};

if (kategori && halamanKategori[kategori]) {
  document.getElementById("btnKembali").href =
    halamanKategori[kategori];
} else {
  document.getElementById("btnKembali").href = "index.html";
}


