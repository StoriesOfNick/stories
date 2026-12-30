(() => {
  const STORAGE_KEY = 'nickstories-anecdotes';
  const list = document.getElementById('communityAnecdotes');
  if (!list) return;

  let entries = [];
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (Array.isArray(stored)) entries = stored;
  } catch {
    entries = [];
  }

  entries.sort((a, b) => new Date(b.date) - new Date(a.date)).forEach((entry, index) => {
    const card = document.createElement('section');
    card.className = `about-box anecdote-feature${index % 2 ? ' anecdote-change' : ''}`;
    card.style.marginBottom = '26px';

    const eyebrow = document.createElement('span');
    eyebrow.className = 'eyebrow';
    eyebrow.textContent = `New anecdote · ${new Date(entry.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}`;
    const title = document.createElement('h2');
    title.className = 'anecdote-title';
    title.textContent = entry.title;
    const copy = document.createElement('div');
    copy.className = 'anecdote-copy';
    const opening = document.createElement('p');
    opening.className = 'anecdote-opening';
    opening.textContent = entry.opening;
    copy.append(opening);
    (Array.isArray(entry.paragraphs) ? entry.paragraphs : []).forEach(text => {
      const paragraph = document.createElement('p');
      paragraph.textContent = text;
      copy.append(paragraph);
    });
    card.append(eyebrow, title, copy);
    list.append(card);
  });
})();
