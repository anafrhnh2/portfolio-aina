import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { About } from './components/about/about';
import { Projects } from './components/projects/projects';
import { Achievement } from './components/achievement/achievement';
import { Contact } from './components/contact/contact';
import { Skills } from './components/skills/skills';


@Component({
  imports: [RouterOutlet, Navbar, Hero, About, Projects, Achievement, Contact, Skills],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})

export class App {
  protected readonly title = signal('portfolio-aina');
}
