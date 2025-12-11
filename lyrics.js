let fontSize = 18;

async function loadLyrics() {
    const params = new URLSearchParams(location.search);
    const id = params.get("id");

    const res = await fetch("hymns.json");
    const hymns = await res.json();

    const hymn = hymns[id];

    document.getElementById("title").textContent = hymn.title;
    document.getElementById("lyrics").textContent = hymn.lyrics;
}

function changeFontSize(amount) {
    fontSize += amount;
    if (fontSize < 12) fontSize = 12;

    document.getElementById("lyrics").style.fontSize = fontSize + "px";
}

window.onload = loadLyrics;
