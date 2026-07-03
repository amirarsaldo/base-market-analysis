export function calculateMacd(values) {
  return {
    label: 'MACD',
    value: values?.length ? 0 : null,
  };
}
