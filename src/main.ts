import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { script } from './app/script';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

bootstrapApplication(App, {
  providers:[
    provideFirebaseApp(()=>initializeApp(script.firebaseConfig)),
    provideFirestore(()=>getFirestore())
  ]
})
  .catch((err) => console.error(err));
