import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
   count =0;
   doubleCount = this.count * 2;

  onAddCount() {
    this.count += 1;
    this.doubleCount = this.count * 2;
  }
}
