const getCentsFromCurrencyString = (currencyString: string): number => {
  const cleanedString = `${currencyString.replace(/\$|,/g, '')}`;
  const cents = Math.round(parseFloat(cleanedString) * 100);

  return cents;
};

export default getCentsFromCurrencyString;
