import { Component } from '@angular/core';
import { Todo } from './todo.model';
import { ApiService } from './api.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  todos?: Todo[] | null;
  todo!: Todo;
  actionLabel!: string;

  constructor(private api: ApiService){
    this.todo = new Todo();
    this.getTodos();
  }

  getTodos(){
    this.api.getTodos().then(
      (payload) => {
        this.todos = payload.data;
      }
    )
  }
  check(todo:Todo){}

  addTodo(){
    if(this.todo.id){
      this.update();
      return;
    }
    this.api.addTodo(this.todo);
    this.getTodos();

    // .then( (payload) => {
    //   if(payload.data != null || payload.data != undefined){
    //     console.log(payload)
    //   }
    // })
  }

  seleciona(todo:Todo){
    this.todo = todo;
  }
  update(){
    this.api.update(this.todo)
    .then(()=>{
      let index = this.todos?.findIndex(t=>t.id == this.todo.id);
      this.todos[index] = this.todo;
    })
  }



}
