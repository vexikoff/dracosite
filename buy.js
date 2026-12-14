const params = new URLSearchParams(window.location.search);
const c = params.get('c');

if (c === null) {
    setTimeout(() => {
        window.location.href = "https://t.me/dracospc_bot";
    }, 5000);
}
else {
    setTimeout(() => {
        window.location.href = "https://t.me/dracospc_bot?start=" + c;
    }, 5000);
}