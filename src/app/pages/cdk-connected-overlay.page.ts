
  import {Component, signal} from '@angular/core';
  import {CdkConnectedOverlay} from "@angular/cdk/overlay";

  @Component({
    imports: [ CdkConnectedOverlay],
    template: `
    <div style="height: 100vh">
      <h1>Page with *ngIf</h1>
      <div class="components-grid">
        <button #trigger (click)="toggle()">toggle overlay visibility</button>
      </div>
      <ng-template cdkConnectedOverlay
         [cdkConnectedOverlayOrigin]="trigger"
         [cdkConnectedOverlayOpen]="isOpen()"
         [cdkConnectedOverlayPush]="true"
         [cdkConnectedOverlayOffsetY]="10"
         [cdkConnectedOverlayOffsetX]="10"
         [cdkConnectedOverlayMinHeight]="300"
         [cdkConnectedOverlayWidth]="300"
         [cdkConnectedOverlayPositions]="[
            {
              originX: 'end',
              originY: 'bottom',
              overlayX: 'start',
              overlayY: 'top',
            },
            {
              originX: 'start',
              originY: 'bottom',
              overlayX: 'start',
              overlayY: 'top',
            },
          ]"
         (overlayOutsideClick)="close()"
         (detach)="close()"
      >
        <div style="background: white; padding: 40px; border: 1px solid red">hi there, i'm in the cdk overlay</div>
      </ng-template>
    </div>`
  })
  export default class CdkConnectedOverlayPage {
    readonly isOpen = signal(false);

    toggle():void {
      this.isOpen.update((isOpen) => !isOpen);
    }

    close():void {
      this.isOpen.set(false);
    }
  }
