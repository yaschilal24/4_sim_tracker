// FILE: src/utils/index.ts
export function formatTime(ts: number | null): string {
  if (!ts) return '—';
  const d = new Date(ts);
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function formatRelativeDay(ts: number | null): string {
  if (!ts) return '—';
  const d = new Date(ts);
  const now = new Date();
  const sameDay = d.toDateString() === now.toDateString();
  if (sameDay) return `Today, ${formatTime(ts)}`;
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (d.toDateString() === yesterday.toDateString()) return `Yesterday, ${formatTime(ts)}`;
  return d.toLocaleDateString();
}

export function truncate(text: string, max = 60): string {
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

export function maskPhone(phone: string | null): string {
  if (!phone) return 'Number not reported';
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 4) return phone;
  return `+${digits.slice(0, Math.max(0, digits.length - 4))}${digits.slice(-4).padStart(4, '•')}`;
}

export function groupMessagesByConversation<T extends { sender: string; receivedAt: number }>(
  messages: T[]
): Map<string, T[]> {
  const map = new Map<string, T[]>();
  for (const m of messages) {
    const list = map.get(m.sender) ?? [];
    list.push(m);
    map.set(m.sender, list);
  }
  for (const list of map.values()) list.sort((a, b) => b.receivedAt - a.receivedAt);
  return map;
}

export function formatCount(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}