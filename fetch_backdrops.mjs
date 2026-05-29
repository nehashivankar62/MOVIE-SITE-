import { readFileSync, writeFileSync } from 'fs';
import https from 'https';

const API_KEY = '8265bd1679663a7ea12ac168da84d2e8';
const movies = JSON.parse(readFileSync('movies.json'));

function get(url) {
    return new Promise((resolve) => {
        https.get(url, { timeout: 8000 }, res => {
            let data = '';
            res.on('data', c => data += c);
            res.on('end', () => {
                try { resolve(JSON.parse(data)); } catch { resolve(null); }
            });
        }).on('error', () => resolve(null)).on('timeout', () => resolve(null));
    });
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

const results = {};
let found = 0, notFound = 0;

for (let i = 0; i < movies.length; i++) {
    const m = movies[i];
    const query = encodeURIComponent(m.title);
    const year = m.year || '';
    const url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}&year=${year}&language=en-US`;
    
    const data = await get(url);
    const result = data?.results?.[0];
    
    if (result?.backdrop_path) {
        results[m.slug] = {
            title: m.title,
            year: m.year,
            backdrop: `https://image.tmdb.org/t/p/w1280${result.backdrop_path}`
        };
        found++;
    } else {
        // try without year filter
        const url2 = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}&language=en-US`;
        const data2 = await get(url2);
        const r2 = data2?.results?.[0];
        if (r2?.backdrop_path) {
            results[m.slug] = {
                title: m.title,
                year: m.year,
                backdrop: `https://image.tmdb.org/t/p/w1280${r2.backdrop_path}`
            };
            found++;
        } else {
            results[m.slug] = { title: m.title, year: m.year, backdrop: null };
            notFound++;
        }
    }

    process.stdout.write(`\r${i+1}/${movies.length} — found: ${found}, missing: ${notFound}`);
    // stay under TMDB rate limit (40 req/10s)
    if ((i + 1) % 35 === 0) await sleep(2000);
    else await sleep(80);
}

writeFileSync('backdrops.json', JSON.stringify(results, null, 2));
console.log(`\nDone. ${found} found, ${notFound} missing → backdrops.json`);
