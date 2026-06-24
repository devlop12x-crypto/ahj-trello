/**
 * State — хранит и персистит данные доски в LocalStorage.
 * Структура: { columns: [ { id, title, cards: [ { id, text } ] } ] }
 */

const STORAGE_KEY = 'trello-board-state';

const DEFAULT_STATE = {
  columns: [
    { id: 'col-1', title: 'TODO', cards: [] },
    { id: 'col-2', title: 'IN PROGRESS', cards: [] },
    { id: 'col-3', title: 'DONE', cards: [] },
  ],
};

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) { /* ignore */ }
  return structuredClone(DEFAULT_STATE);
}

function save(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export { load, save, STORAGE_KEY };
