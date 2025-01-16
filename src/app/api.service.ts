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
    const {data, error} = await this.supabase
    .from('todos').insert(todo);

    return {data, error}
   }
   
}
