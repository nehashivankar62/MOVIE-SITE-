document.addEventListener('DOMContentLoaded', function () {
    const button = document.querySelector('.comment-form button');
    const textarea = document.querySelector('.comment-form textarea');
    const commentForm = document.querySelector('.comment-form');

    if (!button || !textarea || !commentForm) return;

    const API_URL = 'https://e05ec91e-b1e7-450f-8d03-764316aa2849.gateway.boltic.app/record';

    // Create posts container and insert right after the comment form
    const postsContainer = document.createElement('div');
    postsContainer.style.cssText = 'margin-top: 2rem;';
    commentForm.parentNode.insertBefore(postsContainer, commentForm.nextSibling);

    function renderPost(text) {
        const post = document.createElement('div');
        post.style.cssText = [
            'border-top: 1px solid rgba(255,255,255,0.15)',
            'padding: 1.2rem 0',
            'font-family: Inter, sans-serif',
            'font-size: 1rem',
            'font-weight: 300',
            'line-height: 1.7',
            'color: inherit',
            'opacity: 0.85',
            'word-break: break-word'
        ].join(';');
        post.textContent = text;
        postsContainer.appendChild(post);
    }

    // Fetch existing posts
    fetch(API_URL)
        .then(r => r.json())
        .then(data => {
            const list = data.data || data.records || (Array.isArray(data) ? data : []);
            list.forEach(item => {
                const text = item.post_decoded || (item.fields && item.fields.post_decoded);
                if (text) renderPost(text);
            });
        })
        .catch(() => {});

    button.addEventListener('click', async function () {
        const text = textarea.value.trim();
        if (!text) return;

        // Render immediately — don't wait for API
        renderPost(text);
        textarea.value = '';

        button.disabled = true;
        button.textContent = 'POSTING...';

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ post_decoded: text })
            });
            button.textContent = response.ok ? 'POSTED ✓' : 'ERROR — TRY AGAIN';
        } catch (err) {
            button.textContent = 'ERROR — TRY AGAIN';
        }

        setTimeout(() => {
            button.textContent = 'POST';
            button.disabled = false;
        }, 2000);
    });
});
