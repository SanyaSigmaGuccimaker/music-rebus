import { describe, expect, it } from 'vitest';
import { existsSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { TOURS, TOTAL_SONGS, audioUrl, getSong, tileArt } from './songs';

describe('content of Music Rebus', () => {
  it('has 4 tours with 5 songs each', () => {
    expect(TOURS).toHaveLength(4);
    for (const tour of TOURS) {
      expect(tour.songs).toHaveLength(5);
      expect(tour.intro.length).toBeGreaterThan(40);
      expect(tour.outro.length).toBeGreaterThan(20);
      expect(tour.rules.length).toBeGreaterThanOrEqual(3);
    }
    expect(TOTAL_SONGS).toBe(20);
  });

  it('has 80 tiles: 4 cartoon pictures for every song', () => {
    const tiles = TOURS.flatMap((tour) => tour.songs.flatMap((song) => song.tiles));
    expect(tiles).toHaveLength(80);
    for (const tile of tiles) {
      expect(tile.img, `no photo for ${tile.label}`).toBeTruthy();
      const file = resolve(process.cwd(), 'public', tile.img as string);
      expect(existsSync(file), `missing ${file}`).toBe(true);
      expect(statSync(file).size).toBeGreaterThan(10_000);
      expect(tileArt(tile), `no picture for ${tile.label}`).toBeTruthy();
      expect(tile.label.trim().length).toBeGreaterThan(0);
    }
  });

  it('never repeats the same photo or picture across all 80 tiles', () => {
    const imgs = TOURS.flatMap((tour) => tour.songs.flatMap((song) => song.tiles.map((tile) => tile.img)));
    expect(new Set(imgs).size).toBe(80);
    const arts = TOURS.flatMap((tour) => tour.songs.flatMap((song) => song.tiles.map((tile) => tileArt(tile))));
    expect(new Set(arts).size).toBe(80);
  });

  it('keeps song ids and titles unique and fills host context', () => {
    const songs = TOURS.flatMap((tour) => tour.songs);
    expect(new Set(songs.map((song) => song.id)).size).toBe(20);
    expect(new Set(songs.map((song) => song.title)).size).toBe(20);
    for (const song of songs) {
      expect(song.artist.trim().length).toBeGreaterThan(0);
      expect(song.derivation.length).toBeGreaterThan(25);
      expect(song.context.length).toBeGreaterThan(40);
      expect(song.hostScript.length).toBeGreaterThan(30);
      expect(song.hook.length).toBeGreaterThan(10);
    }
  });

  it('uses verified artists for corrected facts', () => {
    const songs = TOURS.flatMap((tour) => tour.songs);
    const byId = Object.fromEntries(songs.map((song) => [song.id, song]));
    expect(byId.eagle.artist).toBe('Максим Фадеев & Григорий Лепс');
    expect(byId.eagle.year).toBe('2017');
    expect(byId.jet.artist).toBe('MACAN & YASMI');
    expect(byId.jet.year).toBe('2025');
    expect(byId.dinastiya.artist).toBe('VILLIAN & madk1d');
    expect(byId.dinastiya.year).toBe('2026');
    expect(byId.shade.artist).toBe('By Индия, Xcho & МОТ');
    expect(byId.pchelki.artist).toBe('stimulvibe');
    expect(byId.bank.artist).toBe('ICEGERGERT & Zivert');
    expect(byId.sun.year).toBe('2021');
  });

  it('has a real audio file for every answer', () => {
    for (const tour of TOURS) {
      for (const song of tour.songs) {
        const file = resolve(process.cwd(), 'public', audioUrl(song.id));
        expect(existsSync(file), `missing ${file}`).toBe(true);
        expect(statSync(file).size).toBeGreaterThan(100_000);
      }
    }
  });

  it('wraps indices when navigating', () => {
    expect(getSong(0, 0).id).toBe('bee');
    expect(getSong(3, 4).id).toBe('bank');
    expect(getSong(4, 5).id).toBe('bee');
  });
});
