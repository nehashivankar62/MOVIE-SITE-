import Anthropic from '@anthropic-ai/sdk';
import { readFileSync, writeFileSync } from 'fs';

const client = new Anthropic();
const movies = JSON.parse(readFileSync('movies.json'));

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function rewriteMovie(movie) {
    const chaptersText = movie.chapters.map(ch => {
        return `Chapter ${ch.num} — ${ch.title}
Lead: ${ch.sectionLead.replace(/<[^>]+>/g, '')}
${ch.paragraphs.join('\n\n')}`;
    }).join('\n\n---\n\n');

    const prompt = `You are rewriting film criticism for a cinephile magazine. The goal is to make it feel like it was written by a human film lover — personal, curious, slightly opinionated, with warmth and texture. NOT like an AI essay.

Rules:
- Write like someone who genuinely loves this film and wants to share what makes it special
- Use natural flow: observations that build on each other, not bullet-point logic
- Vary sentence length — short punchy sentences mixed with longer ones
- Avoid phrases like: "It is a film that...", "The defining...", "It is worth noting...", "This is...", "One can...", "masterpiece", "masterclass"
- No passive academic constructions — be direct and alive
- Keep roughly the same length per paragraph
- Preserve the chapter structure: return ONLY a JSON array of chapter objects, each with: num, title, sectionLead (keep original HTML), quote (keep original), paragraphs (array of rewritten strings)
- sectionLead and quote must be EXACTLY as given — do not change them
- Rewrite ONLY the paragraphs array

Movie: ${movie.title} (${movie.year}), directed by ${movie.director}
Tagline: ${movie.tagline}

Current chapters:
${chaptersText}

Return ONLY valid JSON — an array of chapter objects. No explanation, no markdown fences.`;

    const response = await client.messages.create({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 2000,
        messages: [{ role: 'user', content: prompt }]
    });

    const raw = response.content[0].text.trim();
    // Strip markdown fences if present
    const json = raw.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '').trim();
    const rewritten = JSON.parse(json);

    // Merge back: keep all original fields, only replace paragraphs
    return movie.chapters.map((ch, i) => ({
        ...ch,
        paragraphs: rewritten[i]?.paragraphs || ch.paragraphs
    }));
}

const failed = [];
let done = 0;

for (let i = 0; i < movies.length; i++) {
    const m = movies[i];
    try {
        const newChapters = await rewriteMovie(m);
        movies[i] = { ...m, chapters: newChapters };
        done++;
        process.stdout.write(`\r✓ ${done}/${movies.length}  (${m.title})`);
    } catch (e) {
        failed.push({ slug: m.slug, error: e.message });
        process.stdout.write(`\r✗ ${m.slug}: ${e.message}\n`);
    }
    // Rate limit: ~1 req/sec for haiku
    await sleep(1200);
}

writeFileSync('movies.json', JSON.stringify(movies, null, 2));
console.log(`\n\nDone. ${done} rewritten, ${failed.length} failed.`);
if (failed.length) console.log('Failed:', failed.map(f => f.slug).join(', '));
