const wisata = [
    {id:1, nama:"Pantai Kuta", kategori:"pantai", img:"Pantai kuta.jpg"},
    {id:2, nama:"Pura Besakih", kategori:"budaya", img:"Pura besakih.jpg"},
    {id:3, nama:"Danau Batur", kategori:"gunung", img:"Danau batur.jpg"},
    {id:4, nama:"Pantai Pandawa", kategori:"pantai", img:"Pantai pandawa.jpg"},
    {id:5, nama:"Pura Ulun Danu", kategori:"budaya", img:"Luhur uluwatu.jpg"},
];


let favorit = [];

function renderWisata(list) {
    const container = document.getElementById("wisataContainer");
    container.innerHTML = "";

    list.forEach(w => {
        container.innerHTML += `
            <div class="card">
                <img src="${w.img}">
                <div class="card-body">
                    <p>${w.nama}</p>
                    <span class="fav" onclick="addFav('${w.nama}')">🤍</span>
                </div>
            </div>
        `;
    });
}
renderWisata(wisata);

function addFav(nama) {
    if (!favorit.includes(nama)) {
        favorit.push(nama);
        renderFav();
    }
}

function renderFav() {
    const box = document.getElementById("favContainer");
    box.innerHTML = favorit.map(f => `<p>⭐ ${f}</p>`).join("");
}

document.getElementById("selectKategori").addEventListener("change", function () {
    const val = this.value;
    if (val === "all") renderWisata(wisata);
    else renderWisata(wisata.filter(w => w.kategori === val));
});

document.getElementById("search").addEventListener("keyup", function () {
    const q = this.value.toLowerCase();
    renderWisata(wisata.filter(w => w.nama.toLowerCase().includes(q)));
});


function register() {
    const user = document.getElementById("regUser").value;
    const pass = document.getElementById("regPass").value;

    if (!user || !pass) return alert("Isi semua data");

    if (localStorage.getItem(user)) {
        alert("Username sudah digunakan!");
        return;
    }

    localStorage.setItem(user, pass);
    alert("Registrasi berhasil, silakan login!");
    showLogin();
}

function login() {
    const user = document.getElementById("loginUser").value;
    const pass = document.getElementById("loginPass").value;

    const storedPass = localStorage.getItem(user);

    if (storedPass && storedPass === pass) {
        alert("Login berhasil!");
        document.getElementById("loginPage").classList.add("hidden");
        document.getElementById("app").classList.remove("hidden");
    } else {
        alert("Username atau password salah!");
    }
}

function logout() {
    document.getElementById("app").classList.add("hidden");
    document.getElementById("loginPage").classList.remove("hidden");
}


function showReg() {
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("regPage").classList.remove("hidden");
}
function showLogin() {
    document.getElementById("regPage").classList.add("hidden");
    document.getElementById("loginPage").classList.remove("hidden");
};
 