export function calculateMovingAverage(values, period = 10) {
  return {
    label: 'Moving Average',
    period,
    value: values?.length ? values[values.length - 1] : null,
  };
}
