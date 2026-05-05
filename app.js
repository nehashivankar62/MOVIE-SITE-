document.addEventListener('DOMContentLoaded', function () {
    const button = document.querySelector('.comment-form button');
    const textarea = document.querySelector('.comment-form textarea');
    const communitySection = document.querySelector('.community-section');

    if (!button || !textarea || !communitySection) return;

    const API_URL = 'https://e05ec91e-b1e7-450f-8d03-764316aa2849.gateway.boltic.app/record';

    // Create posts container and insert before the community-section
    const postsContainer = document.createElement('div');
    postsContainer.className = 'posts-container';
    postsContainer.style.cssText = 'max-width: 800px; margin: 0 auto 4rem auto; padding: 0 2rem;';
    communitySection.parentNode.insertBefore(postsContainer, communitySection);

    function renderPost(text, prepend = false) {
        const post = document.createElement('div');
        post.style.cssText = `
            border-top: 1px solid rgba(255,255,255,0.08);
            padding: 1.5rem 0;
            font-family: 'Inter', sans-serif;
            font-size: 1rem;
            font-weight: 300;
            line-height: 1.7;
            opacity: 0.85;
        `;
        post.textContent = text;
        if (prepend && postsContainer.firstChild) {
            postsContainer.insertBefore(post, postsContainer.firstChild);
        } else {
            postsContainer.appendChild(post);
        }
    }

    // Fetch existing posts
    async function loadPosts() {
        try {
            const res = await fetch(API_URL);
            if (!res.ok) return;
            const data = await res.json();
            const records = data.data || data.records || data || [];
            const list = Array.isArray(records) ? records : [];
            list.forEach(item => {
                const text = item.post_decoded || item.fields?.post_decoded;
                if (text) renderPost(text);
            });
        } catch (e) {
            // silently fail — posts just won't load
        }
    }

    loadPosts();

    button.addEventListener('click', async function () {
        const text = textarea.value.trim();
        if (!text) return;

        button.disabled = true;
        button.textContent = 'POSTING...';

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ post_decoded: text })
            });

            if (response.ok) {
                renderPost(text, true);
                textarea.value = '';
                button.textContent = 'POSTED ✓';
                setTimeout(() => {
                    button.textContent = 'POST';
                    button.disabled = false;
                }, 2000);
            } else {
                throw new Error('Failed');
            }
        } catch (err) {
            button.textContent = 'ERROR — TRY AGAIN';
            button.disabled = false;
        }
    });
});
