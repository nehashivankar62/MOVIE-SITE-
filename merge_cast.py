#!/usr/bin/env python3
"""Merge cast/crew batch files into movies.json"""
import json, glob, sys, os

movies_path = '/projects/sample/movie-site/movies.json'

with open(movies_path) as f:
    movies = json.load(f)

movie_map = {m['slug']: i for i, m in enumerate(movies)}

merged = 0
for fname in sorted(glob.glob('/tmp/cast_batch_*.json')):
    print(f'Processing {fname}...')
    try:
        with open(fname) as f:
            batch = json.load(f)
        for slug, data in batch.items():
            if slug in movie_map:
                movies[movie_map[slug]].update(data)
                merged += 1
            else:
                print(f'  WARNING: slug "{slug}" not found in movies.json')
        print(f'  Applied {len(batch)} movies from {fname}')
    except Exception as e:
        print(f'  ERROR with {fname}: {e}')

with open(movies_path, 'w', encoding='utf-8') as f:
    json.dump(movies, f, indent=2, ensure_ascii=False)

print(f'\nDone! Merged {merged} movies total.')

# Verify
with open(movies_path) as f:
    movies2 = json.load(f)
with_cast = sum(1 for m in movies2 if m.get('cast'))
print(f'Movies with cast data: {with_cast}/{len(movies2)}')
