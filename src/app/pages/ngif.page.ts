
  import {Component, signal} from '@angular/core';
  import {CommonModule} from "@angular/common";

  @Component({
    imports: [
      CommonModule
    ],
    template: `
    <div>
      <h1>Page with *ngIf</h1>
      <div class="components-grid">
        <button (click)="toggled.set(!toggled())">toggle visibility</button>
        <div *ngIf="!toggled()">toggled!</div>
      </div>
    </div>`
    })
  export default class NgIfPage {
    readonly toggled = signal(false);
  }
