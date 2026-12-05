/* ============================================================
   БИБЛИОТЕКА ЗАПРЕТНЫХ ЗНАНИЙ — Логика каталога
   
   Этот файл:
     • читает данные из data.js (глобальная переменная libraryData)
     • рендерит разделы и карточки книг
     • открывает модальное окно с деталями книги
     • обрабатывает закрытие модалки (крестик, клик по фону, Esc)
   
   Чтобы добавить новую книгу — отредактируйте data.js.
   Чтобы изменить поведение — правьте этот файл.
   ============================================================ */

(function () {
    'use strict';

    // ---------- ПРОВЕРКА ДАННЫХ ----------
    if (typeof libraryData === 'undefined') {
        console.warn('[Библиотека] data.js не загружен. Каталог пуст.');
        return;
    }

    // ---------- DOM-ЭЛЕМЕНТЫ ----------
    const catalogEl  = document.getElementById('catalog');
    const modalEl    = document.getElementById('bookModal');
    const modalBody  = document.getElementById('modalBody');
    const closeBtn   = modalEl ? modalEl.querySelector('.close') : null;

    // ============================================================
    // РЕНДЕРИНГ КАТАЛОГА
    // ============================================================

    function renderCatalog() {
        if (!catalogEl) return;
        catalogEl.innerHTML = '';

        libraryData.sections.forEach(section => {
            const sectionEl = document.createElement('section');
            sectionEl.className = 'section';
            sectionEl.id = section.id;

            // Заголовок раздела
            const title = document.createElement('h2');
            title.className = 'section-title';
            title.textContent = section.title;
            sectionEl.appendChild(title);

            // Сетка книг
            const grid = document.createElement('div');
            grid.className = 'books-grid';

            section.books.forEach(book => {
                grid.appendChild(renderBookCard(book));
            });

            sectionEl.appendChild(grid);
            catalogEl.appendChild(sectionEl);
        });
    }

    // ============================================================
    // КАРТОЧКА ОДНОЙ КНИГИ
    // ============================================================

    function renderBookCard(book) {
        const card = document.createElement('article');
        card.className = 'book-card';
        card.dataset.bookId = book.id;

        // --- Обложка ---
        const cover = document.createElement('div');
        cover.className = 'book-cover';

        if (book.coverImage) {
            const img = document.createElement('img');
            img.src = book.coverImage;
            img.alt = book.title;
            img.loading = 'lazy';
            // Если картинка не загрузилась — покажем эмодзи
            img.onerror = function () {
                this.remove();
                const fallback = document.createElement('span');
                fallback.className = 'emoji-placeholder';
                fallback.textContent = book.cover || '📖';
                cover.appendChild(fallback);
            };
            cover.appendChild(img);
        } else {
            const emoji = document.createElement('span');
            emoji.className = 'emoji-placeholder';
            emoji.textContent = book.cover || '📖';
            cover.appendChild(emoji);
        }
        card.appendChild(cover);

        // --- Название ---
        const title = document.createElement('h3');
        title.className = 'book-title';
        title.textContent = book.title;
        card.appendChild(title);

        // --- Описание (курсивом) ---
        if (book.description) {
            const desc = document.createElement('p');
            desc.className = 'book-description';
            desc.textContent = book.description;
            card.appendChild(desc);
        }

        // --- Условия хранения (кратко) ---
        if (book.condition) {
            const cond = document.createElement('p');
            cond.className = 'book-condition';
            cond.textContent = '⚠ ' + truncate(book.condition, 90);
            card.appendChild(cond);
        }

        // --- Кнопки действий ---
        const actions = document.createElement('div');
        actions.className = 'book-actions';

        if (book.hasSeparatePage && book.pageUrl) {
            const readLink = document.createElement('a');
            readLink.className = 'book-link';
            readLink.href = book.pageUrl;
            readLink.textContent = '📖 Читать';
            actions.appendChild(readLink);
        }

        const detailsBtn = document.createElement('button');
        detailsBtn.className = 'details-btn';
        detailsBtn.textContent = 'Подробнее';
        detailsBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            openModal(book);
        });
        actions.appendChild(detailsBtn);

        card.appendChild(actions);

        // Клик по самой карточке тоже открывает модалку
        card.addEventListener('click', () => openModal(book));
        card.style.cursor = 'pointer';

        return card;
    }

    // ============================================================
    // МОДАЛЬНОЕ ОКНО С ДЕТАЛЯМИ КНИГИ
    // ============================================================

    function openModal(book) {
        if (!modalEl || !modalBody) return;

        // --- Языки ---
        let languagesHTML = '';
        if (book.languages && Object.keys(book.languages).length) {
            const items = Object.entries(book.languages)
                .map(([lang, name]) => `
                    <li>
                        <span class="language-name">${escapeHTML(lang)}:</span>
                        <span>${escapeHTML(name)}</span>
                    </li>
                `)
                .join('');
            languagesHTML = `
                <div class="modal-section">
                    <h3>🌐 Названия на магических языках</h3>
                    <ul class="languages-list">${items}</ul>
                </div>
            `;
        }

        // --- Условия хранения ---
        let conditionHTML = '';
        if (book.condition) {
            conditionHTML = `
                <div class="modal-section">
                    <h3>⚠️ Условия хранения и выдачи</h3>
                    <div class="condition-box">${escapeHTML(book.condition)}</div>
                </div>
            `;
        }

        // --- Ссылка на полную версию ---
        let readLinkHTML = '';
        if (book.hasSeparatePage && book.pageUrl) {
            readLinkHTML = `
                <div class="modal-section">
                    <a class="book-link" href="${escapeAttr(book.pageUrl)}">
                        📖 Открыть полную версию →
                    </a>
                </div>
            `;
        }

        modalBody.innerHTML = `
            <h2 class="modal-title">${escapeHTML(book.title)}</h2>
            ${book.description ? `<p class="book-description" style="margin-bottom:20px;">${escapeHTML(book.description)}</p>` : ''}
            ${languagesHTML}
            ${conditionHTML}
            ${readLinkHTML}
        `;

        modalEl.style.display = 'block';
        modalEl.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        if (!modalEl) return;
        modalEl.style.display = 'none';
        modalEl.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    // ============================================================
    // ОБРАБОТЧИКИ СОБЫТИЙ
    // ============================================================

    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    if (modalEl) {
        modalEl.addEventListener('click', (e) => {
            if (e.target === modalEl) closeModal();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalEl && modalEl.style.display === 'block') {
            closeModal();
        }
    });

    // ============================================================
    // ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
    // ============================================================

    function truncate(str, maxLen) {
        if (!str) return '';
        return str.length > maxLen ? str.slice(0, maxLen - 1) + '…' : str;
    }

    function escapeHTML(str) {
        if (str == null) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    function escapeAttr(str) {
        return escapeHTML(str).replace(/"/g, '&quot;');
    }

    // ============================================================
    // СТАРТ
    // ============================================================

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', renderCatalog);
    } else {
        renderCatalog();
    }

})();
