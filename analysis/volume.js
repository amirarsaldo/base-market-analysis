export function analyzeVolume(data) {
  return {
    summary: 'Volume analysis placeholder',
    totalVolume: data?.reduce((sum, item) => sum + (item.volume ?? 0), 0) ?? 0,
  };
}
