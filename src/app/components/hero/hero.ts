import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  roleLines = ['FULLSTACK DEVELOPER,', 'WEB DESIGNER &', 'SOFTWARE TESTER.'];
  portraitUrl = 'images/aina-portrait.png';
}
