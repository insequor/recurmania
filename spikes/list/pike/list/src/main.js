import './style.css';
import { initializeAuth, isAuthConfigured, signIn, signOut } from './auth.js';
import { getImageUrl, loadEntries, saveEntries, uploadImage } from './storage.js';

const elements = {
  authButton: document.querySelector('#auth-button'),
  welcomeSignin: document.querySelector('#welcome-signin'),
  accountLabel: document.querySelector('#account-label'),
  setupNotice: document.querySelector('#setup-notice'),
  signedOutPanel: document.querySelector('#signed-out-panel'),
  workspace: document.querySelector('#workspace'),
  form: document.querySelector('#entry-form'),
  title: document.querySelector('#entry-title'),
  notes: document.querySelector('#entry-notes'),
  image: document.querySelector('#entry-image'),
  fileName: document.querySelector('#file-name'),
  addEntry: document.querySelector('#add-entry'),
  entryCount: document.querySelector('#entry-count'),
  emptyState: document.querySelector('#empty-state'),
  entriesList: document.querySelector('#entries-list'),
  status: document.querySelector('#status-message'),
};

let entries = [];

function showStatus(message, isError = false) {
  elements.status.textContent = message;
  elements.status.classList.toggle('is-error', isError);
}

function setSignedIn(account) {
  const signedIn = Boolean(account);
  elements.accountLabel.textContent = signedIn ? account.name || account.username : 'Not signed in';
  elements.authButton.textContent = signedIn ? 'Sign out' : 'Sign in';
  elements.authButton.hidden = !isAuthConfigured;
  elements.signedOutPanel.hidden = signedIn;
  elements.workspace.hidden = !signedIn;
  elements.setupNotice.hidden = isAuthConfigured;
}

function makeEntryCard(entry) {
  const card = document.createElement('article');
  card.className = 'entry-card';

  const content = document.createElement('div');
  content.className = 'entry-content';
  const title = document.createElement('h3');
  title.textContent = entry.title;
  content.append(title);

  if (entry.notes) {
    const notes = document.createElement('p');
    notes.className = 'entry-notes';
    notes.textContent = entry.notes;
    content.append(notes);
  }

  const meta = document.createElement('p');
  meta.className = 'entry-meta';
  meta.textContent = new Date(entry.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium' });
  content.append(meta);
  card.append(content);

  if (entry.image?.id) {
    const image = document.createElement('img');
    image.className = 'entry-image';
    image.alt = entry.image.name || 'Uploaded image';
    image.loading = 'lazy';
    image.dataset.driveItemId = entry.image.id;
    card.append(image);
  }

  const remove = document.createElement('button');
  remove.className = 'button button-remove';
  remove.type = 'button';
  remove.textContent = 'Remove';
  remove.setAttribute('aria-label', `Remove ${entry.title}`);
  remove.addEventListener('click', () => removeEntry(entry.id));
  card.append(remove);
  return card;
}

async function renderEntries() {
  elements.entriesList.replaceChildren(...entries.map(makeEntryCard));
  elements.emptyState.hidden = entries.length > 0;
  elements.entryCount.textContent = `${entries.length} ${entries.length === 1 ? 'note' : 'notes'}`;

  const images = elements.entriesList.querySelectorAll('img[data-drive-item-id]');
  for (const image of images) {
    try {
      const url = await getImageUrl(image.dataset.driveItemId);
      image.src = url;
    } catch {
      image.alt = 'Image preview unavailable';
      image.classList.add('image-unavailable');
    }
  }
}

async function refreshEntries() {
  entries = await loadEntries();
  await renderEntries();
}

async function handleSignIn() {
  try {
    showStatus('Opening Microsoft sign-in…');
    const account = await signIn();
    setSignedIn(account);
    await refreshEntries();
    showStatus('You’re signed in. Your private space is ready.');
  } catch (error) {
    showStatus(error.message, true);
  }
}

async function removeEntry(id) {
  const previousEntries = entries;
  entries = entries.filter((entry) => entry.id !== id);
  try {
    await saveEntries(entries);
    await renderEntries();
    showStatus('Note removed.');
  } catch (error) {
    entries = previousEntries;
    await renderEntries();
    showStatus(`Could not remove the note. ${error.message}`, true);
  }
}

elements.authButton.addEventListener('click', async () => {
  if (elements.authButton.textContent === 'Sign out') {
    try {
      await signOut();
      entries = [];
      setSignedIn(undefined);
      await renderEntries();
      showStatus('You’ve signed out.');
    } catch (error) {
      showStatus(error.message, true);
    }
    return;
  }
  await handleSignIn();
});

elements.welcomeSignin.addEventListener('click', handleSignIn);

elements.image.addEventListener('change', () => {
  elements.fileName.textContent = elements.image.files[0]?.name || 'No image selected';
});

elements.form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const title = elements.title.value.trim();
  if (!title) return;

  elements.addEntry.disabled = true;
  showStatus('Saving your note…');
  try {
    const file = elements.image.files[0];
    const image = file ? await uploadImage(file) : undefined;
    const newEntry = {
      id: crypto.randomUUID(),
      title,
      notes: elements.notes.value.trim(),
      createdAt: new Date().toISOString(),
      ...(image ? { image } : {}),
    };
    const updatedEntries = [newEntry, ...entries];
    await saveEntries(updatedEntries);
    entries = updatedEntries;
    elements.form.reset();
    elements.fileName.textContent = 'No image selected';
    await renderEntries();
    showStatus('Saved to your OneDrive app folder.');
  } catch (error) {
    showStatus(`Could not save your note. ${error.message}`, true);
  } finally {
    elements.addEntry.disabled = false;
  }
});

async function initializeApp() {
  try {
    const account = await initializeAuth();
    setSignedIn(account);
    if (account) {
      await refreshEntries();
      showStatus('Welcome back. Your private space is ready.');
    }
  } catch (error) {
    setSignedIn(undefined);
    showStatus(`Microsoft sign-in could not initialize. ${error.message}`, true);
  }
}

initializeApp();