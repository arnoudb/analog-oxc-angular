import {Component, signal} from '@angular/core';
import {CommonModule, AsyncPipe} from "@angular/common";
import EchoComponent from "./echo";
import {BehaviorSubject} from "rxjs";

@Component({
  imports: [
    CommonModule,
    EchoComponent,
    AsyncPipe
  ],
  templateUrl: './template-in-template.page.html',
  styleUrl: './template-in-template.page.scss'
})
export default class TemplateInTemplatePage {
  input1 = signal('input 1');
  input2 = signal('input 2');

  subject$ = new BehaviorSubject(1);

  ngOnInit() {
    this.subject$.next(2);
  }
}
