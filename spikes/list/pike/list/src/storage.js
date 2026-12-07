import { graphRequest } from './auth.js';

const dataFilePath = '/me/drive/special/approot:/habits-data.json:/content';
const maxImageBytes = 4 * 1024 * 1024;

export async function loadEntries() {
  try {
    const response = await graphRequest(dataFilePath);
    const entries = await response.json();
    return Array.isArray(entries) ? entries : [];
  } catch (error) {
    if (error.status === 404) return [];
    throw error;
  }
}

export async function saveEntries(entries) {
  const content = new Blob([JSON.stringify(entries, null, 2)], { type: 'application/json' });
  await graphRequest(dataFilePath, { method: 'PUT', body: content, headers: { 'Content-Type': 'application/json' } });
}

export async function uploadImage(file) {
  if (!file.type.startsWith('image/')) throw new Error('Choose an image file.');
  if (file.size > maxImageBytes) throw new Error('Choose an image smaller than 4 MB for this starter version.');
  const safeName = file.name.replace(/[^\w.-]/g, '-').slice(-80) || 'image';
  const remoteName = `${crypto.randomUUID()}-${safeName}`;
  const response = await graphRequest(`/me/drive/special/approot:/${encodeURIComponent(remoteName)}:/content`, {
    method: 'PUT',
    body: file,
    headers: { 'Content-Type': file.type || 'application/octet-stream' },
  });
  const driveItem = await response.json();
  return { id: driveItem.id, name: driveItem.name };
}

export async function getImageUrl(driveItemId) {
  const response = await graphRequest(`/me/drive/items/${encodeURIComponent(driveItemId)}`);
  const driveItem = await response.json();
  const downloadUrl = driveItem['@microsoft.graph.downloadUrl'];
  if (!downloadUrl) throw new Error('OneDrive did not return an image preview URL.');
  return downloadUrl;
}