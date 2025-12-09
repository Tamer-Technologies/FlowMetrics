export function getChartConfigHoriz(chartData, dataKey) {
  if (!dataKey) return {};

  const chartConfig = Object.keys(chartData[0]).reduce((prev, key, index) => {
    if (key === dataKey) return prev;

    const colorIndex = (index % 5) + 1;

    prev[key] = {
      label: key[0].toUpperCase() + key.slice(1),
      color: `var(--chart-${colorIndex})`,
    };

    return prev;
  }, {});

  return chartConfig;
}

export function getChartConfigVertic(chartData, nameKey) {
  if (!nameKey) return {};

  const chartConfig = chartData.reduce((prev, item, index) => {
    const colorIndex = (index % 5) + 1;

    prev[item[nameKey]] = {
      label: item[nameKey],
      color: `var(--chart-${colorIndex})`,
    };

    return prev;
  }, {});

  return chartConfig;
}
