import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

////////////////////////////////////////////////////////////////////////////////////////////////////////
// TODO TEMP CODE!  Force JIT compiler to be available as fallback, needed for PRIME NG
///////////////////////////////////////////////////////////////////////////////////////////////////////
import '@angular/compiler';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `<router-outlet />`,
})
export class App {}
