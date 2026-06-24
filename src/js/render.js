/**
 * render.js — строит DOM-дерево на основе состояния.
 */

/**
 * Создаёт DOM-карточку по данным.
 * @param {{ id: string, text: string }} cardData
 * @returns {HTMLElement}
 */
export function createCardEl(cardData) {
  const card = document.createElement('div');
  card.classList.add('card');
  card.dataset.cardId = cardData.id;

  const text = document.createElement('span');
  text.classList.add('card__text');
  text.textContent = cardData.text;

  const deleteBtn = document.createElement('button');
  deleteBtn.classList.add('card__delete');
  deleteBtn.setAttribute('aria-label', 'Delete card');
  deleteBtn.textContent = '✕';
  deleteBtn.dataset.action = 'delete-card';

  card.append(text, deleteBtn);

  return card;
}

/**
 * Создаёт DOM-колонку по данным.
 * @param {{ id: string, title: string, cards: Array }} colData
 * @returns {HTMLElement}
 */
export function createColumnEl(colData) {
  const column = document.createElement('div');
  column.classList.add('column');
  column.dataset.columnId = colData.id;

  // Header
  const header = document.createElement('div');
  header.classList.add('column__header');
  header.textContent = colData.title;

  // Cards container
  const cardsEl = document.createElement('div');
  cardsEl.classList.add('column__cards');
  cardsEl.dataset.columnCards = colData.id;

  colData.cards.forEach((card) => {
    cardsEl.append(createCardEl(card));
  });

  // Footer — кнопка + форма
  const footer = document.createElement('div');
  footer.classList.add('column__footer');

  const addBtn = document.createElement('button');
  addBtn.classList.add('add-card-btn');
  addBtn.textContent = 'Add another card';
  addBtn.dataset.action = 'open-add-form';

  const form = document.createElement('div');
  form.classList.add('add-card-form');
  form.dataset.addForm = colData.id;

  const textarea = document.createElement('textarea');
  textarea.placeholder = 'Enter a title for this card…';
  textarea.rows = 3;

  const actions = document.createElement('div');
  actions.classList.add('add-card-form__actions');

  const confirmBtn = document.createElement('button');
  confirmBtn.classList.add('btn-add');
  confirmBtn.textContent = 'Add Card';
  confirmBtn.dataset.action = 'confirm-add-card';

  const cancelBtn = document.createElement('button');
  cancelBtn.classList.add('btn-cancel');
  cancelBtn.setAttribute('aria-label', 'Cancel');
  cancelBtn.textContent = '✕';
  cancelBtn.dataset.action = 'cancel-add-form';

  actions.append(confirmBtn, cancelBtn);
  form.append(textarea, actions);

  footer.append(addBtn, form);

  column.append(header, cardsEl, footer);

  return column;
}

/**
 * Полностью перерисовывает доску из состояния.
 * @param {HTMLElement} boardEl
 * @param {{ columns: Array }} state
 */
export function renderBoard(boardEl, state) {
  // replaceChildren() без аргументов — современный способ очистить и заполнить контейнер
  boardEl.replaceChildren(...state.columns.map(createColumnEl));
}
