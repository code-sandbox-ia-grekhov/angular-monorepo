import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RequestMethodWorker } from './request-method-worker/request-method-worker';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RequestMethodWorker],
  templateUrl: './app.html',
})
export class App implements OnInit {
  protected readonly title = signal('worker-angular');
  workerResponse = signal<string | number>('');

  ngOnInit(): void {
    // Создаём воркер
    const worker = new Worker(new URL('./heavy.worker.ts', import.meta.url), {
      type: 'module',
    });

    // Получаем ответ
    worker.onmessage = ({ data }) => {
      console.log('Main thread received:', data);
      this.workerResponse.set(data);
      // worker.terminate(); // можно убрать, если хочешь использовать воркер повторно
    };

    // Отправляем данные для вычисления
    worker.postMessage({ a: 5, b: 7 });
  }
}
