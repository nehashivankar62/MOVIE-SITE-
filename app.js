function initComments() {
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
        const idSpan = document.createElement('span');
        idSpan.textContent = id;
        const dateSpan = document.createElement('span');
        dateSpan.textContent = formatDate(date);
        meta.appendChild(idSpan);
        meta.appendChild(dateSpan);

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
            const res = await fetch(url, { headers: authHeaders() });
            if (!res.ok) return;
            const data = await res.json();
            if (!data.ok) return;
            postsList.innerHTML = '';
            (data.comments || []).forEach(c => {
                postsList.appendChild(makePostEl(c.post_decoded, c.created_at, c.user_name));
            });
        } catch (_) {}
    }

    loadComments();

    // Post a new comment
    button.addEventListener('click', async function () {
        const text = textarea.value.trim();
        if (!text) return;

        button.disabled = true;
        button.textContent = 'POSTING...';
        try {
            const res = await fetch('/api/comments', {
                method: 'POST',
                headers: authHeaders(),
                body: JSON.stringify({ post_decoded: text, movie }),
            });
            if (!res.ok) {
                const err = await res.json().catch(() => ({}));
                throw new Error(err.error || `Server error ${res.status}`);
            }
            textarea.value = '';
            button.textContent = 'POSTED ✓';
            await loadComments();
        } catch (e) {
            button.textContent = 'ERROR';
            console.error('Post failed:', e.message);
        }
        setTimeout(() => { button.textContent = 'SHARE'; button.disabled = false; }, 2000);
    });
}

// app.js is injected dynamically after DOM is ready, so DOMContentLoaded has
// already fired. Run directly; fall back to the event if somehow loaded early.
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initComments);
} else {
    initComments();
}
