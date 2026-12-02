import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Background } from './components/background/background';
import { Contact } from './components/contact/contact';
import { Hero } from './components/hero/hero';
import { Projects } from './components/projects/projects';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Hero, Projects, Background, Contact],
  template: `
    <a class="skip" href="#projects">Skip to projects</a>
    <app-hero />
    <main>
      <app-projects />
      <app-background />
    </main>
    <app-contact />
  `,
})
export class App {}
