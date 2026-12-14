let h = '';
let d = false;

function a() {
    let n = location.hash;
    if (n === '#preview' && h !== '#preview') {
        h = n;
        d = false;
        let t = window.innerHeight;
        let m = document.documentElement.scrollHeight - window.innerHeight;
        let g = t < m ? t : m;
        if (g <= 0) {
            b();
            return;
        }
        window.scrollTo({
            top: g,
            behavior: 'smooth'
        });
    } else {
        h = n;
        d = false;
    }
}

function b() {
    if (location.hash === '#preview' && !d) {
        d = true;
        h = '';
        history.replaceState(history.state, '', location.pathname + location.search);
    }
}

function c() {
    if (location.hash !== '#preview' || d) {
        return;
    }
    let y = window.scrollY;
    let t = window.innerHeight;
    let m = document.documentElement.scrollHeight - window.innerHeight;
    let g = t < m ? t : m;
    if (y >= g - 2) {
        b();
    }
}

window.addEventListener('hashchange', a);
window.addEventListener('popstate', a);
window.addEventListener('load', a);
window.addEventListener('pageshow', a);
document.addEventListener('DOMContentLoaded', a);
window.addEventListener('scroll', c, { passive: true });

if (document.readyState !== 'loading') {
    a();
}