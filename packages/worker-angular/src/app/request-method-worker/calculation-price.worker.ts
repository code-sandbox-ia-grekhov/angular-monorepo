/// <reference lib="webworker" />

const createPriceValue = (price: number) => {
  return `${price}$`;
};

addEventListener('message', ({ data }) => {
  const response = createPriceValue(data);
  postMessage(response);
});
