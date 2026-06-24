import '../css/style.css';
import { load, save } from './state';
import { renderBoard, createCardEl } from './render';
import initDnD from './dnd';

function generateId() {
  return `card-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function syncStateFromDOM(state) {
  const board = document.getElementById('board');
  board.querySelectorAll('.column').forEach((colEl) => {
    const col = state.columns.find((c) => c.id === colEl.dataset.columnId);
    if (!col) return;
    const cardEls = colEl.querySelectorAll('.card:not(.card--placeholder)');
    col.cards = Array.from(cardEls).map((el) => ({
      id: el.dataset.cardId,
      text: el.querySelector('.card__text').textContent,
    }));
  });
  save(state);
}

function openAddForm(colEl) {
  colEl.querySelector('.add-card-btn').style.display = 'none';
  const form = colEl.querySelector('.add-card-form');
  form.classList.add('is-open');
  form.querySelector('textarea').focus();
}

function closeAddForm(colEl) {
  colEl.querySelector('.add-card-btn').style.display = '';
  const form = colEl.querySelector('.add-card-form');
  form.classList.remove('is-open');
  form.querySelector('textarea').value = '';
}

function addCard(colEl, state) {
  const form = colEl.querySelector('.add-card-form');
  const text = form.querySelector('textarea').value.trim();
  if (!text) return;

  const colId = colEl.dataset.columnId;
  const col = state.columns.find((c) => c.id === colId);
  const newCard = { id: generateId(), text };
  col.cards.push(newCard);
  save(state);

  colEl.querySelector('[data-column-cards]').append(createCardEl(newCard));
  closeAddForm(colEl);
}

function deleteCard(cardEl, state) {
  const { cardId } = cardEl.dataset;
  state.columns.forEach((col) => {
    col.cards = col.cards.filter((c) => c.id !== cardId);
  });
  save(state);
  cardEl.remove();
}

function bindBoardEvents(boardEl, state) {
  boardEl.addEventListener('click', (evt) => {
    const { action } = evt.target.dataset;
    if (!action) return;
    const colEl = evt.target.closest('.column');
    const cardEl = evt.target.closest('.card');

    switch (action) {
      case 'open-add-form':
        openAddForm(colEl);
        break;
      case 'confirm-add-card':
        addCard(colEl, state);
        break;
      case 'cancel-add-form':
        closeAddForm(colEl);
        break;
      case 'delete-card':
        if (cardEl) deleteCard(cardEl, state);
        break;
      default:
        break;
    }
  });

  boardEl.addEventListener('keydown', (evt) => {
    if (evt.target.tagName !== 'TEXTAREA') return;
    const colEl = evt.target.closest('.column');
    if (evt.key === 'Enter' && !evt.shiftKey) {
      evt.preventDefault();
      addCard(colEl, state);
    }
    if (evt.key === 'Escape') {
      closeAddForm(colEl);
    }
  });
}

(function init() {
  const state = load();
  const boardEl = document.getElementById('board');

  renderBoard(boardEl, state);
  bindBoardEvents(boardEl, state);
  initDnD(boardEl, () => syncStateFromDOM(state));
}());
