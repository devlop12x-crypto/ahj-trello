/**
 * dnd.js — реализация Drag & Drop через mouse events
 */

let draggedEl = null;
let ghostEl = null;
let placeholder = null;
let offsetX = 0;
let offsetY = 0;

function setCursorGrabbing() {
  document.body.style.cursor = 'grabbing';
  document.body.style.userSelect = 'none';
}

function resetCursor() {
  document.body.style.cursor = '';
  document.body.style.userSelect = '';
}

function positionGhost(clientX, clientY) {
  ghostEl.style.left = `${clientX - offsetX + window.scrollX}px`;
  ghostEl.style.top = `${clientY - offsetY + window.scrollY}px`;
}

function cancelDrag() {
  if (!draggedEl) return;
  draggedEl.style.visibility = '';
  if (ghostEl) ghostEl.remove();
  if (placeholder) placeholder.remove();
  draggedEl = null;
  ghostEl = null;
  placeholder = null;
  resetCursor();
}

export default function initDnD(boardEl, onDrop) {
  // ── mousedown ─────────────────────────────────────────────────────────────
  boardEl.addEventListener('mousedown', (evt) => {
    const card = evt.target.closest('.card');
    if (!card || evt.target.dataset.action === 'delete-card') return;

    evt.preventDefault();

    draggedEl = card;

    const rect = card.getBoundingClientRect();
    offsetX = evt.clientX - rect.left;
    offsetY = evt.clientY - rect.top;

    ghostEl = card.cloneNode(true);
    ghostEl.classList.add('card--dragging');
    ghostEl.style.width = `${rect.width}px`;
    ghostEl.style.height = `${rect.height}px`;
    positionGhost(evt.clientX, evt.clientY);
    document.body.append(ghostEl);

    placeholder = document.createElement('div');
    placeholder.classList.add('card', 'card--placeholder');
    placeholder.style.height = `${rect.height}px`;

    draggedEl.style.visibility = 'hidden';
    draggedEl.after(placeholder);

    setCursorGrabbing();
  });

  // ── mousemove ─────────────────────────────────────────────────────────────
  document.addEventListener('mousemove', (evt) => {
    if (!draggedEl) return;
    evt.preventDefault();

    positionGhost(evt.clientX, evt.clientY);

    ghostEl.style.display = 'none';
    placeholder.style.display = 'none';

    const target = document.elementFromPoint(evt.clientX, evt.clientY);

    ghostEl.style.display = '';
    placeholder.style.display = '';

    if (!target) return;

    const overCard = target.closest('.card:not(.card--placeholder)');
    const overCardsContainer = target.closest('[data-column-cards]');
    const overColumn = target.closest('.column');

    if (overCard && overCard !== draggedEl) {
      const { top, height } = overCard.getBoundingClientRect();
      if (evt.clientY < top + height / 2) {
        overCard.before(placeholder);
      } else {
        overCard.after(placeholder);
      }
    } else if (overCardsContainer && overCardsContainer !== placeholder.parentNode) {
      overCardsContainer.append(placeholder);
    } else if (overColumn && !overCardsContainer) {
      const container = overColumn.querySelector('[data-column-cards]');
      if (container && container !== placeholder.parentNode) {
        container.append(placeholder);
      }
    }
  });

  // ── mouseup ───────────────────────────────────────────────────────────────
  document.addEventListener('mouseup', () => {
    if (!draggedEl) return;

    if (placeholder && placeholder.parentNode) {
      placeholder.before(draggedEl);
      placeholder.remove();
    } else {
      draggedEl.style.visibility = '';
    }

    draggedEl.style.visibility = '';
    ghostEl.remove();

    draggedEl = null;
    ghostEl = null;
    placeholder = null;
    offsetX = 0;
    offsetY = 0;

    resetCursor();
    onDrop();
  });

  window.addEventListener('blur', cancelDrag);
}
