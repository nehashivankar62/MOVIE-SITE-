document.addEventListener('DOMContentLoaded', function () {
    const button = document.querySelector('.comment-form button');
    const textarea = document.querySelector('.comment-form textarea');

    if (!button || !textarea) return;

    button.addEventListener('click', async function () {
        const text = textarea.value.trim();
        if (!text) return;

        button.disabled = true;
        button.textContent = 'POSTING...';

        try {
            const response = await fetch('https://e05ec91e-b1e7-450f-8d03-764316aa2849.gateway.boltic.app/record', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ post_decoded: text })
            });

            if (response.ok) {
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
