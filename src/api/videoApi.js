import { getApiBaseUrl, getVideoEndpoint } from '../config/api';
import { addHistory } from '../utils/history';

export async function fetchVideoMetadata(url, tool = 'Home') {
  const endpoint = await getVideoEndpoint();
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || `Request failed (${response.status})`);
  }

  await addHistory({ url, title: data.title, tool });
  return data;
}

export async function fetchKeywords(url) {
  const base = await getApiBaseUrl();
  const response = await fetch(
    `${base}/api/keywords?url=${encodeURIComponent(url)}`,
  );
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Failed to fetch keywords');
  await addHistory({ url, title: data.title, tool: 'Keyword Suggestion' });
  return data;
}

export async function compareVideos(url1, url2) {
  const base = await getApiBaseUrl();
  const response = await fetch(`${base}/api/compare`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url1, url2 }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Compare failed');
  await addHistory({ url: url1, title: data.video1?.title, tool: 'Compare' });
  return data;
}

export async function fetchChannel(url) {
  const base = await getApiBaseUrl();
  const response = await fetch(
    `${base}/api/channel?url=${encodeURIComponent(url)}`,
  );
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Failed to fetch channel');
  await addHistory({ url, title: data.title, tool: 'Channel Analyzer' });
  return data;
}
