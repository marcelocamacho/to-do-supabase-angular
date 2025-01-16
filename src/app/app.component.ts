import { Component } from '@angular/core';
import { Todo } from './todo.model';
import { ApiService } from './api.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  todos!: Todo[];
  todo!: Todo;
  actionLabel!: string;

  constructor(private api: ApiService){
    this.todo = new Todo();
  }

  check(todo:Todo){}

  addTodo(){
    this.api.addTodo(this.todo)
    .then( (payload) => {
      if(payload != null || payload != undefined){
        console.log(payload.data);
      } 
    })
  }
}
