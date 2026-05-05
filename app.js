document.addEventListener('DOMContentLoaded', function () {
    const button = document.querySelector('.comment-form button');
    const textarea = document.querySelector('.comment-form textarea');
    const postsList = document.getElementById('posts-list');

    if (!button || !textarea || !postsList) return;

    const API_URL = 'https://e05ec91e-b1e7-450f-8d03-764316aa2849.gateway.boltic.app/record';

    // Derive movie slug from current page filename e.g. "fallen-angels"
    const movieSlug = window.location.pathname.split('/').pop().replace('.html', '') || 'index';

    function renderPost(text) {
        const post = document.createElement('div');
        post.style.borderTop = '1px solid rgba(255,255,255,0.15)';
        post.style.padding = '1.2rem 0';
        post.style.fontFamily = 'Inter, sans-serif';
        post.style.fontSize = '1rem';
        post.style.fontWeight = '300';
        post.style.lineHeight = '1.7';
        post.style.color = '#f0e8d8';
        post.style.opacity = '0.9';
        post.style.wordBreak = 'break-word';
        post.textContent = text;
        postsList.appendChild(post);
    }

    // Load posts filtered to this movie
    fetch(API_URL)
        .then(r => r.json())
        .then(data => {
            const list = data.data || data.records || (Array.isArray(data) ? data : []);
            list.forEach(item => {
                const text = item.post_decoded || (item.fields && item.fields.post_decoded);
                const movie = item.movie || (item.fields && item.fields.movie);
                // Show only posts tagged to this movie (or untagged legacy posts are skipped)
                if (text && movie === movieSlug) renderPost(text);
            });
        })
        .catch(() => {});

    button.addEventListener('click', async function () {
        const text = textarea.value.trim();
        if (!text) return;

        // Render immediately
        renderPost(text);
        textarea.value = '';

        button.disabled = true;
        button.textContent = 'POSTING...';

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ post_decoded: text, movie: movieSlug })
            });
            button.textContent = response.ok ? 'POSTED ✓' : 'ERROR';
        } catch (err) {
            button.textContent = 'ERROR';
        }

        setTimeout(() => {
            button.textContent = 'POST';
            button.disabled = false;
        }, 2000);
    });
});
