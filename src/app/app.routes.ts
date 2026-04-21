import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { InstrumentComponent } from './instrument/instrument';
import { AboutComponent } from './about/about';
import { NoteComponent } from './note/note';

export const routes: Routes = [
  {
     path: 'home', component: HomeComponent
  },
  
  {
     path: 'instrument', component: InstrumentComponent 
  },

  { 
    path: 'about', component: AboutComponent 
  },

  { 
    path: 'note', component: NoteComponent 
  },

  { 
    path: '', redirectTo: '/home', pathMatch: 'full' 
  }
];