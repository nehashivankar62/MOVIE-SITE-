document.addEventListener('DOMContentLoaded', function () {
    const button = document.querySelector('.comment-form button');
    const textarea = document.querySelector('.comment-form textarea');
    const postsList = document.getElementById('posts-list');

    if (!button || !textarea || !postsList) return;

    const API_URL = 'https://e05ec91e-b1e7-450f-8d03-764316aa2849.gateway.boltic.app/record';

    button.addEventListener('click', async function () {
        const text = textarea.value.trim();
        if (!text) return;

        // Show post immediately
        const post = document.createElement('p');
        post.textContent = text;
        post.style.cssText = 'padding: 1rem 0; border-top: 1px solid rgba(255,255,255,0.12); margin: 0; font-size: 1rem; font-weight: 300; line-height: 1.7;';
        postsList.appendChild(post);
        textarea.value = '';

        // Save to API silently
        button.disabled = true;
        button.textContent = 'POSTING...';
        try {
            await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ post_decoded: text })
            });
        } catch (e) {}
        button.textContent = 'POSTED ✓';
        setTimeout(() => { button.textContent = 'POST'; button.disabled = false; }, 2000);
    });
});
