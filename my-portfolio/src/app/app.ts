import { Component } from '@angular/core';
import { Masthead } from './layout/masthead/masthead';
import { Hero } from './features/hero/hero';
import { About } from './features/about/about';
import { Experience } from './features/experience/experience';
import { Projects } from './features/projects/projects';
import { Contact } from './features/contact/contact';

@Component({
  selector: 'app-root',
  imports: [Masthead, Hero, About, Experience, Projects, Contact],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
