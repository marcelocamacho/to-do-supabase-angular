import { Injectable } from '@angular/core';
import {createClient, SupabaseClient} from '@supabase/supabase-js';
import { environment } from '../environments/environment';
import { Todo } from './todo.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  supabaseUrl = environment.supabaseUrl;
  supabaseKey = environment.supbaseKey;
  supabase: SupabaseClient;

  constructor() {
    this.supabase = createClient(this.supabaseUrl,this.supabaseKey);

   }

   async addTodo(todo:Todo){
    const {error} = await this.supabase
      .from('todos')
      .insert(todo);
    //   .then( (code) => {
    //     if(code.status==201){
    //       data = todo;
    //     }
    //   },
    //   (err) => {return err}
    // );
    // return {data, error}
    return error;
   }

   async getTodos(){
    const {data, error} = await this.supabase
      .from('todos')
      .select('*');

    return {data,error}
  }

  async update(todo:Todo){
    const {data, error} = await this.supabase
    .from('todos')
    .update(todo)
    .match({id:todo.id});
    //.eq('id',todo.id)

    return {data,error};
  }

  async delete(todo:Todo){
    const {data, error} = await this.supabase
    .from('todos')
    .delete()
    .match({id:todo.id});
    //.eq('id',todo.id)

    return {data,error};
  }
}
