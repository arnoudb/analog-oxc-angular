import {Component, input} from "@angular/core";

@Component({
  selector: 'echo',
  templateUrl: 'echo.html'
})
export default class EchoComponent {
  echo = input('');
}
