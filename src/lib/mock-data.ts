export function formatFollowers(n?: number): string {
  if (!n) return '—'
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`
  return n.toString()
}

export function regionLabel(r: string): string {
  const map: Record<string, string> = {
    'north-india': 'North India',
    'south-india': 'South India',
    'east-india': 'East India',
    'west-india': 'West India',
    'pan-india': 'Pan-India',
  }
  return map[r] ?? r
}

export function tierLabel(t?: string): string {
  const map: Record<string, string> = {
    nano: 'Nano (<10K)',
    micro: 'Micro (10K–100K)',
    mid: 'Mid (100K–500K)',
    macro: 'Macro (500K–1M)',
    mega: 'Mega (1M+)',
  }
  return t ? (map[t] ?? t) : '—'
}
