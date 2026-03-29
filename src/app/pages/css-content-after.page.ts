import {Component} from '@angular/core';
import {CommonModule} from "@angular/common";

@Component({
  imports: [
    CommonModule
  ],
  template: `
    <div>
      <h1>Page with :after style that contains utf8 content (a dot)</h1>
      <p>this page should show text with a dot after the text. The dot is a unicode character placed in the content of an :after selector</p>
      <div class="test-div">
        1) ✅ with css class defined in component definition:
      </div>
      <br>
      <div class="test-div2">
        2) ❌ with css class in external scss file:
      </div>
      <br>
    </div>`,
  styles: [
    `
      .test-div:after {
        content: '\\2022';
      }
    `
  ],
  styleUrl: './css-content-after.page.scss'
})
export default class CssContentAfterPage {}
