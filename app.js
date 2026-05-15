// ── Poster Hero Scroll Effect ──────────────────────────────────────────────
(function initPosterHero() {
    const posterImg = document.querySelector('header img');
    const container = document.querySelector('.editorial-container');
    // Preview on one page only — remove the slug check to enable for all
    const slug = window.location.pathname.split('/').pop();
    if (!posterImg || !container || slug !== 'matrix.html') return;

    const src = posterImg.src;
    const bodyBg = getComputedStyle(document.body).backgroundColor;

    // Full-screen fixed hero
    const hero = document.createElement('div');
    hero.id = 'poster-hero';
    hero.style.cssText = [
        'position:fixed', 'top:0', 'left:0', 'width:100%', 'height:100vh',
        `background:url(${src}) center/cover no-repeat`,
        'z-index:0', 'will-change:filter,transform', 'transform-origin:center top'
    ].join(';');

    // Gradient: transparent → body bg colour, so content slides in cleanly
    const overlay = document.createElement('div');
    overlay.style.cssText = [
        'position:absolute', 'inset:0',
        `background:linear-gradient(to bottom,rgba(0,0,0,0.25) 0%,rgba(0,0,0,0.55) 45%,${bodyBg} 88%)`
    ].join(';');
    hero.appendChild(overlay);

    // Pull title/year from the page and pin it at the base of the hero
    const heroTitleEl = document.querySelector('.hero-title');
    if (heroTitleEl) {
        const pin = document.createElement('div');
        pin.style.cssText = [
            'position:absolute', 'bottom:10%', 'left:0', 'right:0',
            'padding:0 2rem', 'z-index:1', 'pointer-events:none'
        ].join(';');
        pin.innerHTML = heroTitleEl.outerHTML;
        pin.firstChild.style.cssText += ';opacity:0.92;text-shadow:0 2px 20px rgba(0,0,0,0.8);';
        hero.appendChild(pin);
    }

    document.body.insertBefore(hero, document.body.firstChild);

    // Push content below the fold; give it a solid bg so it covers the hero on scroll
    container.style.marginTop = '88vh';
    container.style.position = 'relative';
    container.style.zIndex = '1';
    container.style.backgroundColor = bodyBg;
    container.style.paddingTop = '6vh';

    // Hide the small sidebar poster — the hero replaces it
    posterImg.style.display = 'none';

    // Scroll: blur + gentle scale on hero
    window.addEventListener('scroll', () => {
        const progress = Math.min(window.scrollY / window.innerHeight, 1);
        hero.style.filter    = `blur(${progress * 14}px)`;
        hero.style.transform = `scale(${1 + progress * 0.04})`;
    }, { passive: true });
})();

// ── Comments ───────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
    const button = document.querySelector('.comment-form button');
    const textarea = document.querySelector('.comment-form textarea');
    const postsList = document.getElementById('posts-list');

    if (!button || !textarea || !postsList) return;

    // Derive movie slug from current page filename (e.g. "matrix" from "matrix.html")
    const movie = window.location.pathname.split('/').pop().replace('.html', '') || null;

    function getToken() { return localStorage.getItem('ca_token'); }

    function authHeaders() {
        const t = getToken();
        return t ? { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + t }
                 : { 'Content-Type': 'application/json' };
    }

    function formatDate(iso) {
        return (iso ? new Date(iso) : new Date()).toISOString().slice(0, 10).replace(/-/g, '.');
    }

    function makePostEl(text, date, userName) {
        const id = userName || ('USER_' + Math.random().toString(36).slice(2, 7).toUpperCase());

        const wrapper = document.createElement('div');
        wrapper.style.cssText = 'padding:1.2rem 0;border-top:1px solid rgba(255,255,255,0.12);margin:0;';

        const meta = document.createElement('div');
        meta.style.cssText = 'font-family:"JetBrains Mono",monospace;font-size:0.6rem;opacity:0.5;text-transform:uppercase;letter-spacing:0.1rem;margin-bottom:0.6rem;display:flex;gap:1.5rem;';
        meta.innerHTML = `<span>${id}</span><span>${formatDate(date)}</span>`;

        const body = document.createElement('p');
        body.textContent = text;
        body.style.cssText = 'margin:0 0 0.8rem 0;font-size:1rem;font-weight:300;line-height:1.7;';

        const likeBtn = document.createElement('button');
        let likes = 0, liked = false;
        likeBtn.textContent = '♡  0';
        likeBtn.style.cssText = 'background:transparent;border:1px solid rgba(255,255,255,0.2);color:inherit;padding:0.25rem 0.8rem;font-family:"JetBrains Mono",monospace;font-size:0.65rem;cursor:pointer;letter-spacing:0.05rem;transition:all 0.2s;';
        likeBtn.addEventListener('mouseenter', () => { likeBtn.style.borderColor = 'rgba(255,255,255,0.6)'; });
        likeBtn.addEventListener('mouseleave', () => { likeBtn.style.borderColor = liked ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.2)'; });
        likeBtn.addEventListener('click', () => {
            liked = !liked;
            likes += liked ? 1 : -1;
            likeBtn.textContent = `${liked ? '♥' : '♡'}  ${likes}`;
            likeBtn.style.color = liked ? '#ff6b9d' : 'inherit';
            likeBtn.style.borderColor = liked ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.2)';
        });

        wrapper.appendChild(meta);
        wrapper.appendChild(body);
        wrapper.appendChild(likeBtn);
        return wrapper;
    }

    // Load existing comments for this movie
    async function loadComments() {
        try {
            const url = '/api/comments' + (movie ? '?movie=' + encodeURIComponent(movie) : '');
            const data = await fetch(url, { headers: authHeaders() }).then(r => r.json());
            if (!data.ok || !data.comments?.length) return;
            postsList.innerHTML = '';
            data.comments.forEach(c => {
                postsList.appendChild(makePostEl(c.post_decoded, c.created_at, c.user_name));
            });
        } catch (_) {}
    }

    loadComments();

    // Post a new comment
    button.addEventListener('click', async function () {
        const text = textarea.value.trim();
        if (!text) return;

        // Optimistic render
        postsList.insertBefore(makePostEl(text, null, null), postsList.firstChild);
        textarea.value = '';

        button.disabled = true;
        button.textContent = 'POSTING...';
        try {
            await fetch('/api/comments', {
                method: 'POST',
                headers: authHeaders(),
                body: JSON.stringify({ post_decoded: text, movie }),
            });
            button.textContent = 'POSTED ✓';
        } catch (_) {
            button.textContent = 'ERROR';
        }
        setTimeout(() => { button.textContent = 'POST'; button.disabled = false; }, 2000);
    });
});
