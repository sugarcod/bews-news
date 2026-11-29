/**
 * Client-side TTS player (browser only).
 *  - audio is fetched on demand from /api/tts (never pre-generated),
 *  - cached in the Cache API ("bews-tts-v1") with an in-memory Map fallback,
 *  - one sound at a time: tapping the playing button stops it, tapping another stops the first,
 *  - falls back to window.speechSynthesis (en-US / he-IL) if /api/tts is unreachable.
 */
import { useSyncExternalStore } from 'react';

export type SpeakLang = 'en' | 'he';
export type SpeakState = 'idle' | 'loading' | 'playing';

const CACHE_NAME = 'bews-tts-v2'; // v2: cache key includes the speaking rate
const memory = new Map<string, TtsClip>();
const MAX_MEMORY = 120;
interface TtsClip { blob: Blob; applied: boolean }

// ---------------------------------------------------------------- speaking rate (% of normal)
export const RATE_OPTIONS: Record<SpeakLang, number[]> = { he: [60, 75, 90, 100], en: [75, 90, 100, 110] };
export const DEFAULT_RATES: Record<SpeakLang, number> = { he: 75, en: 100 };
const RATE_KEY = 'bews.ttsRate';
let rates: Record<SpeakLang, number> = (() => {
  try {
    const v = JSON.parse(localStorage.getItem(RATE_KEY) || '{}') as Partial<Record<SpeakLang, number>>;
    const ok = (l: SpeakLang) => (typeof v[l] === 'number' && v[l]! >= 50 && v[l]! <= 150 ? v[l]! : DEFAULT_RATES[l]);
    return { he: ok('he'), en: ok('en') };
  } catch {
    return { ...DEFAULT_RATES };
  }
})();
const rateListeners = new Set<() => void>();
export const getRate = (lang: SpeakLang) => rates[lang];
export function setRate(lang: SpeakLang, value: number): void {
  rates = { ...rates, [lang]: value };
  try { localStorage.setItem(RATE_KEY, JSON.stringify(rates)); } catch { /* private mode */ }
  rateListeners.forEach((l) => l());
}
export function useRates(): Record<SpeakLang, number> {
  return useSyncExternalStore((cb) => { rateListeners.add(cb); return () => rateListeners.delete(cb); }, () => rates);
}

const normalize = (text: string) => text.normalize('NFC').replace(/\s+/g, ' ').trim();
export const ttsKey = (lang: SpeakLang, text: string) => `${lang}|${normalize(text).toLowerCase()}`;
const audioKey = (lang: SpeakLang, text: string, rate: number) => `${rate}|${ttsKey(lang, text)}`;
const cacheUrl = (lang: SpeakLang, text: string, rate: number) => `/__tts-cache/${lang}/${rate}/${encodeURIComponent(normalize(text).toLowerCase())}`;
const hasCacheApi = () => typeof caches !== 'undefined' && window.isSecureContext;
if (hasCacheApi()) void caches.delete('bews-tts-v1').catch(() => {});

async function cachedAudio(lang: SpeakLang, text: string, rate: number): Promise<TtsClip | null> {
  const k = audioKey(lang, text, rate);
  const m = memory.get(k);
  if (m) return m;
  if (!hasCacheApi()) return null;
  try {
    const hit = await (await caches.open(CACHE_NAME)).match(cacheUrl(lang, text, rate));
    if (!hit) return null;
    const a = { blob: await hit.blob(), applied: hit.headers.get('X-TTS-Rate-Applied') !== '0' };
    remember(k, a);
    return a;
  } catch {
    return null;
  }
}
function remember(k: string, a: TtsClip) {
  memory.set(k, a);
  if (memory.size > MAX_MEMORY) memory.delete(memory.keys().next().value!);
}
async function store(lang: SpeakLang, text: string, rate: number, a: TtsClip) {
  remember(audioKey(lang, text, rate), a);
  if (!hasCacheApi()) return;
  try {
    await (await caches.open(CACHE_NAME)).put(cacheUrl(lang, text, rate), new Response(a.blob, { headers: { 'Content-Type': 'audio/mpeg', 'X-TTS-Rate-Applied': a.applied ? '1' : '0' } }));
  } catch { /* quota / private mode — memory cache still works */ }
}

/** MP3 at the user's rate. `applied` = false when the provider ignored the rate (Google), so the player must speed-adjust. */
async function fetchAudio(lang: SpeakLang, text: string, signal: AbortSignal): Promise<TtsClip & { rate: number }> {
  const rate = getRate(lang);
  const hit = await cachedAudio(lang, text, rate);
  if (hit) return { ...hit, rate };
  const res = await fetch(`/api/tts?${new URLSearchParams({ lang, text: normalize(text), rate: String(rate) })}`, { signal });
  if (!res.ok || !/audio/.test(res.headers.get('content-type') || '')) throw new Error(`tts HTTP ${res.status}`);
  const blob = await res.blob();
  if (blob.size < 200) throw new Error('tts: empty audio');
  const a = { blob, applied: res.headers.get('X-TTS-Rate-Applied') !== '0' };
  void store(lang, text, rate, a);
  return { ...a, rate };
}

/** Load a fetched clip into the element and apply client-side speed when the server couldn't. */
function loadInto(el: HTMLAudioElement, a: TtsClip & { rate: number }): void {
  objectUrl = URL.createObjectURL(a.blob);
  el.src = objectUrl;
  const r = a.applied ? 1 : a.rate / 100;
  el.preservesPitch = true;
  el.defaultPlaybackRate = r;
  el.playbackRate = r;
}

// ---------------------------------------------------------------- single global player
let current: { key: string; state: SpeakState } = { key: '', state: 'idle' };
let audio: HTMLAudioElement | null = null;
let objectUrl: string | null = null;
let abort: AbortController | null = null;
let token = 0;
const listeners = new Set<() => void>();
const emit = (key: string, state: SpeakState) => { current = { key, state }; listeners.forEach((l) => l()); };

/** Stop the current media (audio element / speechSynthesis) without touching UI state. */
function releaseMedia(): void {
  token++;
  abort?.abort();
  abort = null;
  if (audio) { audio.onended = null; audio.onerror = null; audio.pause(); audio.removeAttribute('src'); audio.load(); }
  if (objectUrl) { URL.revokeObjectURL(objectUrl); objectUrl = null; }
  if (typeof speechSynthesis !== 'undefined') speechSynthesis.cancel();
}

/** Stop everything: single-item playback AND any full-article sequence. */
export function stopSpeaking(): void {
  releaseMedia();
  emit('', 'idle');
  if (seq.status !== 'idle') setSeq(IDLE_SEQ);
}

function browserUtterance(text: string, lang: SpeakLang): SpeechSynthesisUtterance | null {
  if (typeof speechSynthesis === 'undefined' || typeof SpeechSynthesisUtterance === 'undefined') return null;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang === 'he' ? 'he-IL' : 'en-US';
  const voice = speechSynthesis.getVoices().find((v) => v.lang.replace('_', '-').toLowerCase().startsWith(lang === 'he' ? 'he' : 'en-us'));
  if (voice) u.voice = voice;
  u.rate = getRate(lang) / 100;
  return u;
}

function speakWithBrowser(text: string, lang: SpeakLang, key: string, my: number): boolean {
  if (typeof speechSynthesis === 'undefined' || typeof SpeechSynthesisUtterance === 'undefined') return false;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang === 'he' ? 'he-IL' : 'en-US';
  const voice = speechSynthesis.getVoices().find((v) => v.lang.replace('_', '-').toLowerCase().startsWith(lang === 'he' ? 'he' : 'en-us'));
  if (voice) u.voice = voice;
  u.rate = getRate(lang) / 100;
  u.onend = u.onerror = () => { if (token === my) emit('', 'idle'); };
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
  emit(key, 'playing');
  return true;
}

/** Toggle playback for (text, lang). Call directly from a click/tap handler. */
export function toggleSpeak(text: string, lang: SpeakLang): void {
  const key = ttsKey(lang, text);
  if (current.key === key && current.state !== 'idle') { stopSpeaking(); return; }
  stopSpeaking();
  const my = ++token;
  // Create/unlock the <audio> element synchronously inside the user gesture (Android Chrome autoplay rules).
  if (!audio) {
    audio = new Audio();
    audio.preload = 'auto';
  }
  const el = audio;
  el.muted = false;
  emit(key, 'loading');
  abort = new AbortController();
  fetchAudio(lang, text, abort.signal)
    .then(async (a) => {
      if (token !== my) return;
      loadInto(el, a);
      el.onended = () => { if (token === my) stopSpeaking(); };
      el.onerror = () => { if (token === my && !speakWithBrowser(text, lang, key, my)) emit('', 'idle'); };
      await el.play();
      if (token === my) emit(key, 'playing');
    })
    .catch((e) => {
      if (token !== my || (e instanceof DOMException && e.name === 'AbortError')) return;
      console.warn('[tts] falling back to speechSynthesis:', e instanceof Error ? e.message : e);
      if (!speakWithBrowser(text, lang, key, my)) emit('', 'idle');
    });
}

export function getSpeakState(text: string, lang: SpeakLang): SpeakState {
  return current.key === ttsKey(lang, text) ? current.state : 'idle';
}

/** React hook: playback state of one (text, lang) button + a toggle callback. */
export function useSpeak(text: string, lang: SpeakLang): { state: SpeakState; toggle: () => void } {
  const key = ttsKey(lang, text);
  const state = useSyncExternalStore(
    (cb) => { listeners.add(cb); return () => listeners.delete(cb); },
    () => (current.key === key ? current.state : 'idle'),
  );
  return { state, toggle: () => toggleSpeak(text, lang) };
}

// ---------------------------------------------------------------- full-article playback
export interface SeqItem { id: string; text: string; lang: SpeakLang }
export interface SeqState {
  /** owner id (article id) */
  owner: string;
  status: 'idle' | 'loading' | 'playing' | 'paused';
  index: number;
  total: number;
  itemId: string;
  text: string;
}
const IDLE_SEQ: SeqState = { owner: '', status: 'idle', index: 0, total: 0, itemId: '', text: '' };
let seq: SeqState = IDLE_SEQ;
let seqItems: SeqItem[] = [];
let seqViaBrowser = false;
const seqListeners = new Set<() => void>();
function setSeq(next: SeqState) { seq = next; seqListeners.forEach((l) => l()); }

function prefetch(item?: SeqItem) {
  if (!item) return;
  // Fire-and-forget: warms the Cache API so the next sentence starts instantly.
  fetchAudio(item.lang, item.text, new AbortController().signal).catch(() => {});
}

function playSeqIndex(i: number) {
  releaseMedia();
  const my = token;
  if (i >= seqItems.length) { setSeq(IDLE_SEQ); return; }
  const item = seqItems[i];
  setSeq({ ...seq, status: 'loading', index: i, itemId: item.id, text: item.text });
  const next = () => { if (token === my) playSeqIndex(i + 1); };
  if (!audio) audio = new Audio();
  const el = audio;
  abort = new AbortController();
  fetchAudio(item.lang, item.text, abort.signal)
    .then(async (a) => {
      if (token !== my) return;
      loadInto(el, a);
      el.onended = next;
      el.onerror = next;
      seqViaBrowser = false;
      if (seq.status === 'paused') { prefetch(seqItems[i + 1]); return; } // paused while loading
      await el.play();
      if (token !== my) return;
      setSeq({ ...seq, status: 'playing' });
      prefetch(seqItems[i + 1]);
      prefetch(seqItems[i + 2]);
    })
    .catch((e) => {
      if (token !== my || (e instanceof DOMException && e.name === 'AbortError')) return;
      const u = browserUtterance(item.text, item.lang);
      if (!u) { next(); return; }
      seqViaBrowser = true;
      u.onend = next;
      u.onerror = next;
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
      if (seq.status === 'paused') speechSynthesis.pause();
      else setSeq({ ...seq, status: 'playing' });
    });
}

/** Play a list of items (headline + sentences) one after another. Call from a click handler. */
export function startSequence(owner: string, items: SeqItem[], from = 0): void {
  stopSpeaking();
  if (!items.length) return;
  if (!audio) { audio = new Audio(); audio.preload = 'auto'; } // unlock inside the user gesture
  seqItems = items;
  setSeq({ owner, status: 'loading', index: from, total: items.length, itemId: items[from].id, text: items[from].text });
  prefetch(items[from + 1]);
  playSeqIndex(from);
}

export function pauseSequence(): void {
  if (seq.status !== 'playing' && seq.status !== 'loading') return;
  if (seqViaBrowser) speechSynthesis.pause();
  else audio?.pause();
  setSeq({ ...seq, status: 'paused' });
}

export function resumeSequence(): void {
  if (seq.status !== 'paused') return;
  if (seqViaBrowser) { speechSynthesis.resume(); setSeq({ ...seq, status: 'playing' }); return; }
  if (audio && audio.src) {
    audio.play().then(() => setSeq({ ...seq, status: 'playing' })).catch(() => playSeqIndex(seq.index));
  } else playSeqIndex(seq.index);
}

/** Jump to another item while a sequence is running. */
export function seekSequence(index: number): void {
  if (seq.status === 'idle') return;
  playSeqIndex(Math.max(0, Math.min(index, seqItems.length - 1)));
}

export const stopSequence = stopSpeaking;

export function useSequence(): SeqState {
  return useSyncExternalStore(
    (cb) => { seqListeners.add(cb); return () => seqListeners.delete(cb); },
    () => seq,
  );
}
