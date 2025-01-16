import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { environment } from './environments/environment';
import { enableProdMode } from '@angular/core';
import dotenv from 'dotenv';
import { platformBrowser } from '@angular/platform-browser';


//dotenv.config()

if (environment.production) {
  enableProdMode();
}


// platformBrowser().bootstrapModule(AppModule, {
//   ngZoneEventCoalescing: true
// }).catch(err => console.error(err));

platformBrowserDynamic().bootstrapModule(AppModule, {
  ngZoneEventCoalescing: true
}).catch(err => console.error(err));