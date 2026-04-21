
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-instrument',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './instrument.html'
})
export class InstrumentComponent {
  hangszer = {
    nev: '',
    tipus: '',
    cikkszam: '',
    ar: 0,
    kategoria: ''
  };

  constructor(private router: Router) {}

  mentes() {
    
    console.log('Felvett hangszer adatai:', this.hangszer);
    
    
    this.router.navigate(['/note']);
  }
}