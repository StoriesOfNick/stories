(() => {
  const AUTH_KEY = 'nickstories-anecdotes-auth';
  const STORAGE_KEY = 'nickstories-anecdotes';
  const loginPanel = document.getElementById('loginPanel');
  const editorPanel = document.getElementById('editorPanel');
  const savedPanel = document.getElementById('savedPanel');
  const entryList = document.getElementById('entryList');
  const formStatus = document.getElementById('formStatus');

  const loadEntries = () => {
    try {
      const entries = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(entries) ? entries : [];
    } catch {
      return [];
    }
  };

  const setEditorVisible = visible => {
    loginPanel.hidden = visible;
    editorPanel.hidden = !visible;
    savedPanel.hidden = !visible;
    if (visible) renderEntryList();
  };

  const renderEntryList = () => {
    const entries = loadEntries().sort((a, b) => new Date(b.date) - new Date(a.date));
    entryList.replaceChildren();
    if (!entries.length) {
      const empty = document.createElement('p');
      empty.className = 'admin-hint';
      empty.textContent = 'No anecdotes have been added from this browser yet.';
      entryList.append(empty);
      return;
    }
    entries.forEach(entry => {
      const row = document.createElement('article');
      row.className = 'admin-entry-row';
      const info = document.createElement('div');
      const title = document.createElement('strong');
      title.textContent = entry.title;
      const date = document.createElement('span');
      date.textContent = new Date(entry.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
      info.append(title, date);
      const remove = document.createElement('button');
      remove.className = 'btn admin-delete';
      remove.type = 'button';
      remove.textContent = 'Delete';
      remove.setAttribute('aria-label', `Delete ${entry.title}`);
      remove.addEventListener('click', () => {
        const remaining = loadEntries().filter(item => item.id !== entry.id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(remaining));
        renderEntryList();
      });
      row.append(info, remove);
      entryList.append(row);
    });
  };

  document.getElementById('loginForm').addEventListener('submit', event => {
    event.preventDefault();
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    const credentials = window.NICKSTORIES_ADMIN_AUTH;
    const expectedUser = credentials ? atob(credentials.username) : '';
    const expectedPassword = credentials ? atob(credentials.password) : '';
    if (username === expectedUser && password === expectedPassword) {
      document.getElementById('loginStatus').textContent = '';
      setEditorVisible(true);
      document.getElementById('anecdoteTitle').focus();
      return;
    }
    document.getElementById('loginStatus').textContent = 'Those credentials did not match. Please try again.';
    document.getElementById('loginPassword').value = '';
    document.getElementById('loginPassword').focus();
  });

  document.getElementById('logoutButton').addEventListener('click', () => {
    document.getElementById('loginForm').reset();
    setEditorVisible(false);
    document.getElementById('loginUsername').focus();
  });

  document.getElementById('anecdoteForm').addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const entry = {
      id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      title: String(data.get('title')).trim(),
      opening: String(data.get('opening')).trim(),
      paragraphs: String(data.get('body')).trim().split(/\n\s*\n/).map(text => text.trim()).filter(Boolean),
      date: new Date().toISOString()
    };
    const entries = loadEntries();
    entries.unshift(entry);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    form.reset();
    formStatus.textContent = `“${entry.title}” was saved with today’s date.`;
    renderEntryList();
  });

  setEditorVisible(false);
})();
