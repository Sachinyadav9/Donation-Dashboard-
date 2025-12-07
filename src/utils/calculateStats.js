
export const getTotalAmount = (data = []) => {
  if (!Array.isArray(data)) return 0;

  return data.reduce((total, entry) => total + (entry.amount || 0), 0);
};

export const getDonorCount = (data = []) => {
  if (!Array.isArray(data)) return 0;

  const donorNames = data.map(entry => entry.donor);
  return new Set(donorNames).size;
};



export const getDailyTrends = (data = []) => {
  if (!Array.isArray(data) || data.length === 0) return [];

  const map = {};

  data.forEach(entry => {
    if (!map[entry.date]) {
      map[entry.date] = entry.amount;
    } else {
      map[entry.date] += entry.amount;
    }
  });

  return Object.entries(map).map(([date, total]) => ({
    date,
    total
  }));
};
