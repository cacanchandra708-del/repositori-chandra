```javascript
function salam() {
    alert(
        "Halo, saya Chandra Wiguna Pramudiptha.\n" +
        "Mahasiswa Sistem Komputer Universitas Pamulang.\n" +
        "Terima kasih telah mengunjungi portofolio saya 😊"
    );
}

const form =
document.getElementById(
    "contactForm"
);

form.addEventListener(
    "submit",
    function(e){

    e.preventDefault();

    alert(
        "Pesan berhasil dikirim!\n" +
        "Terima kasih telah menghubungi saya."
    );

    form.reset();
});
```
