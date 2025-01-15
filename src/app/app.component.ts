import { Component } from '@angular/core';
import { Todo } from './todo.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  todos!: Todo[];
  todo!: Todo;
  actionLabel!: string;
  constructor(){
  }

  check(todo:Todo){}
}
