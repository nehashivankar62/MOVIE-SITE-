document.addEventListener('DOMContentLoaded', function () {
    const button = document.querySelector('.comment-form button');
    const textarea = document.querySelector('.comment-form textarea');
    const postsList = document.getElementById('posts-list');

    if (!button || !textarea || !postsList) return;

    const API_URL = 'https://e05ec91e-b1e7-450f-8d03-764316aa2849.gateway.boltic.app/record';

    function formatDate(date) {
        return date.toISOString().slice(0, 10).replace(/-/g, '.');
    }

    function generateId() {
        return 'USER_' + Math.random().toString(36).slice(2, 7).toUpperCase();
    }

    function createPostElement(text) {
        const id = generateId();
        const date = formatDate(new Date());

        const wrapper = document.createElement('div');
        wrapper.style.cssText = 'padding: 1.2rem 0; border-top: 1px solid rgba(255,255,255,0.12); margin: 0;';

        const meta = document.createElement('div');
        meta.style.cssText = 'font-family: "JetBrains Mono", monospace; font-size: 0.6rem; opacity: 0.5; text-transform: uppercase; letter-spacing: 0.1rem; margin-bottom: 0.6rem; display: flex; gap: 1.5rem;';
        meta.innerHTML = `<span>${id}</span><span>${date}</span>`;

        const body = document.createElement('p');
        body.textContent = text;
        body.style.cssText = 'margin: 0 0 0.8rem 0; font-size: 1rem; font-weight: 300; line-height: 1.7;';

        const likeBtn = document.createElement('button');
        let likes = 0;
        likeBtn.textContent = `♡  ${likes}`;
        likeBtn.style.cssText = 'background: transparent; border: 1px solid rgba(255,255,255,0.2); color: inherit; padding: 0.25rem 0.8rem; font-family: "JetBrains Mono", monospace; font-size: 0.65rem; cursor: pointer; letter-spacing: 0.05rem; transition: all 0.2s;';
        likeBtn.addEventListener('mouseenter', () => { likeBtn.style.borderColor = 'rgba(255,255,255,0.6)'; });
        likeBtn.addEventListener('mouseleave', () => { likeBtn.style.borderColor = liked ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.2)'; });

        let liked = false;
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

    button.addEventListener('click', async function () {
        const text = textarea.value.trim();
        if (!text) return;

        postsList.insertBefore(createPostElement(text), postsList.firstChild);
        textarea.value = '';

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
