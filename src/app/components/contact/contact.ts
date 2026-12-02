import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROFILE } from '../../data/profile';

@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="band" id="contact">
      <div class="wrap">
        <h2>Looking for an Angular or full-stack engineer? Let’s talk.</h2>
        <ul>
          <li><a [href]="'mailto:' + p.email">{{ p.email }}</a></li>
          <li><a [href]="p.linkedin" target="_blank" rel="noopener">LinkedIn</a></li>
          <li><a [href]="p.github" target="_blank" rel="noopener">GitHub</a></li>
        </ul>
        <small>© {{ year }} {{ p.name }}, {{ p.location }}. Built with Angular.</small>
      </div>
    </footer>
  `,
  styles: `
    footer {
      background: var(--teal);
      color: var(--on-teal);
    }
    h2 {
      max-width: 24ch;
      margin: 0 0 20px;
      font-size: clamp(30px, 4.4vw, 48px);
      font-weight: 800;
      line-height: 1.05;
      letter-spacing: -0.02em;
      text-wrap: balance;
    }
    ul {
      display: flex;
      flex-wrap: wrap;
      gap: 0 28px;
      margin: 0;
      padding: 0;
      list-style: none;
      font-size: 18px;
    }
    li {
      padding: 10px 0;
      overflow-wrap: anywhere;
    }
    a {
      color: var(--saffron);
      font-weight: 600;
    }
    small {
      display: block;
      margin-top: 36px;
      font-size: 14px;
      opacity: 0.75;
    }
  `,
})
export class Contact {
  protected readonly p = PROFILE;
  protected readonly year = new Date().getFullYear();
}
