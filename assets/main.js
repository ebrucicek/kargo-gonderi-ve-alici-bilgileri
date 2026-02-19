let gondericiAdi = prompt("Gönderici adını yazınız:");
let aliciAdi = prompt("Alıcı adını yazınız:");
let aliciSehir = prompt("Alıcının şehir bilgisini giriniz:");
let aliciIlce = prompt("Alıcının ilçe bilgisini giriniz:");
let kargoFirmasi = prompt("Kargo firmasını giriniz:");
let kargoTakipNo = prompt("Kargo takip numarasını giriniz:");


let info = {
  ad: gondericiAdi,
  aliciKisi: {
    ad: aliciAdi,
    adres: {
      sehir: aliciSehir,
      ilce: aliciIlce
    }
  },
  kargo: {
    firma: kargoFirmasi,
    takipNumara: kargoTakipNo
  }
}

console.log(info);
