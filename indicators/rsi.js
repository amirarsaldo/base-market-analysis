export function calculateRsi(values) {
  return {
    label: 'RSI',
    value: values?.length ? 50 : null,
  };
}
