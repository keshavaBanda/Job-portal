import { Component, signal, WritableSignal, computed, Signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('job-portal-client');
   readonly count: WritableSignal<number> = signal(0);
   readonly doubleCount: Signal<number> = computed(() => this.count() * 2);

  constructor() {
    console.log(this.count());
    this.count.set(1);
  }

  onAddCount() {
    this.count.update((value) => value + 1);
  }

}


