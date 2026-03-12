export const getPeriodKey = (frequency: string) => {
  const now = new Date();

  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const day = now.getDate();

  if (frequency === "Daily") {
    return `${year}-${month}-${day}`;
  }

  if (frequency === "Weekly") {
    const firstDayOfYear = new Date(year, 0, 1);
    const pastDays = Math.floor(
      (now.getTime() - firstDayOfYear.getTime()) / 86400000,
    );

    const weekNumber = Math.ceil((pastDays + firstDayOfYear.getDay() + 1) / 7);

    return `${year}-W${weekNumber}`;
  }

  if (frequency === "Monthly") {
    return `${year}-${month}`;
  }

  if (frequency === "Yearly") {
    return `${year}`;
  }

  return "";
};
