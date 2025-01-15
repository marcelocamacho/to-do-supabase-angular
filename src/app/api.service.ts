import { Injectable } from '@angular/core';
import {createClient, SupabaseClient} from '@supabase/supabase-js';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  supabaseUrl = environment.supabaseUrl;
  supabaseKey = environment.supbaseKey;
  supabase: SupabaseClient;

  constructor() {
    this.supabase = createClient(this.supabaseUrl,this.supabaseKey);
    console.log(this.supabaseUrl)
   }

   
}
