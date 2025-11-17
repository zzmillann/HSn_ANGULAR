import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { Registro } from './app/Components/ZonaCliente/Registro/registro';
bootstrapApplication(Registro, appConfig)
  .catch((err) => console.error(err));
