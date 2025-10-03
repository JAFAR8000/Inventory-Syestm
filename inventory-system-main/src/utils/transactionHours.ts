export const isTransactionInLast24Hours = (transactionTimestamp: number) => {
  const currentTimestamp = Date.now();
  const twentyFourHoursInMs = 24 * 60 * 60 * 1000;
  const timeDifference = currentTimestamp - transactionTimestamp;
  return timeDifference <= twentyFourHoursInMs;
};
