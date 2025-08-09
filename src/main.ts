import { bootstrapApplication, createApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

createApplication(appConfig)
  .catch((err) => console.error(err));
