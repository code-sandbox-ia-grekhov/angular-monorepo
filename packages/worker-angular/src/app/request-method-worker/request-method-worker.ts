import { Component, effect, signal } from '@angular/core';

@Component({
  selector: 'app-request-method-worker',
  templateUrl: './request-method-worker.html',
  styleUrl: './request-method-worker.css',
  standalone: true,
})
export class RequestMethodWorker {
  // Сигнал, чтобы получать и/или отображать асинхрохронный результат выполнения воркера
  workerResponce = signal<string>('');

  // Инициализация воркера
  worker = new Worker(new URL('./calculation-price.worker.ts', import.meta.url), {
    type: 'module',
  });

  constructor() {
    this.worker.onmessage = ({ data }) => {
      console.log(data);
      this.workerResponce.set(data);
    };

    effect(() => {
      console.log('Calculation price: ', this.workerResponce());
    });
  }

  createPrice() {
    this.worker.postMessage(100);
  }
}
