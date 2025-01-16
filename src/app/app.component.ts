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
    this.clear();
    this.getTodos();
  }

  getTodos(){
    this.api.getTodos().then(
      (payload) => {
        this.todos = payload.data;
      }
    )
  }
  check(todo:Todo){
    this.todo = todo;
    this.todo.done = !todo.done;
    this.update();
  }

  clear(){
    this.todo = new Todo();
    this.actionLabel="ADD"
  }

  addTodo(){
    if(this.todo.id){
      this.update();
      return;
    }
    this.api.addTodo(this.todo);
    this.clear();
    this.getTodos();

    // .then( (payload) => {
    //   if(payload.data != null || payload.data != undefined){
    //     console.log(payload)
    //   }
    // })
  }

  seleciona(todo:Todo){
    this.todo = todo;
    this.actionLabel="UPDATE";
  }
  update(){
    this.api.update(this.todo)
    .then(()=>{
      let index = this.todos?.findIndex(t=>t.id == this.todo.id);
      this.todos[index] = this.todo;
      this.clear()
    })
  }

  arrayRemove(arry:Todo[], id:string){
    return arry.filter((elem) => elem.id != id);
  }

  delete(todo:Todo){
    this.api.delete(todo)
      .then((dado)=>{
        this.todos = this.arrayRemove(this.todos, todo.id);
      })
  }

}
