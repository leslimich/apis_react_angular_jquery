import 'zone.js';
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app'; // <--- ¡Solo quita el .ts del final!

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));