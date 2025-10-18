/// <reference lib="webworker" />

export const testFnWorker = (props: { a: number; b: number }) => {
  const { a, b } = props;
  const result = a + b;
  console.log('Worker: result', result);
  return result;
};

// Обработка сообщений из основного потока
addEventListener('message', ({ data }) => {
  console.log('Worker received:', data);
  const result = testFnWorker(data);
  postMessage(result);
});
