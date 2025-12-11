// Splash -> Lista após 2s
window.onload = function () {
    setTimeout(() => {
        document.getElementById("splash").classList.add("hidden");
        document.getElementById("list-screen").classList.remove("hidden");
        loadHymns();
    }, 2000);
};

let hymnsCache = [];

// Carregar lista de hinos
async function loadHymns() {
    const res = await fetch("hymns.json");
    const hymns = await res.json();

    hymnsCache = hymns;
    renderList(hymns);

    document.getElementById("search").addEventListener("input", filterHymns);
}

function renderList(list) {
    const ul = document.getElementById("hymn-list");
    ul.innerHTML = "";

    list.forEach((h, i) => {
        const li = document.createElement("li");
        li.className = "hymn-item";

        li.innerHTML = `
            <span class="hymn-number">${h.number}</span>
            <span>${h.title}</span>
            <span>›</span>
        `;

        li.onclick = () => window.location.href = "lyrics.html?id=" + i;

        ul.appendChild(li);
    });
}

function filterHymns(e) {
    const q = e.target.value.toLowerCase();
    const filtered = hymnsCache.filter(h =>
        h.title.toLowerCase().includes(q) || h.number.includes(q)
    );
    renderList(filtered);
}
