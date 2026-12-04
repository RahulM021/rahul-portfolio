import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROJECTS } from '../../data/profile';

@Component({
  selector: 'app-projects',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="band" id="projects" aria-labelledby="projects-title">
      <div class="wrap">
        <h2 class="sec" id="projects-title">Projects</h2>
        <p class="lead">What I build outside work.</p>
        <div class="list">
          @for (p of projects; track p.name) {
            <article class="project" [class.building]="p.status === 'building'">
              <div class="top">
                <h3>{{ p.name }}</h3>
                <span class="status">{{ p.status === 'building' ? 'In progress' : p.repoUrl ? 'On GitHub' : 'Live' }}</span>
              </div>
              <p>{{ p.summary }}</p>
              <ul class="tags">
                @for (s of p.stack; track s) {
                  <li>{{ s }}</li>
                }
              </ul>
              @if (p.repoUrl || p.liveUrl) {
                <div class="links">
                  @if (p.repoUrl) {
                    <a [href]="p.repoUrl" target="_blank" rel="noopener">View code</a>
                  }
                  @if (p.liveUrl) {
                    <a [href]="p.liveUrl" target="_blank" rel="noopener">Open live demo</a>
                  }
                </div>
              }
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .list {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
      gap: 20px;
    }
    .project {
      display: flex;
      flex-direction: column;
      padding: 24px;
      border: 1px solid var(--line);
      border-top: 6px solid var(--teal);
      border-radius: 4px 4px 12px 12px;
      background: var(--card);
    }
    .project.building {
      border-style: dashed;
      border-top-style: solid;
      border-top-color: var(--saffron);
      background: transparent;
    }
    .top {
      display: flex;
      gap: 12px;
      align-items: baseline;
      justify-content: space-between;
    }
    h3 {
      margin: 0;
      font-size: 21px;
    }
    .status {
      flex: none;
      font-size: 13px;
      font-weight: 600;
      color: var(--soft);
    }
    p {
      margin: 10px 0 16px;
      color: var(--soft);
    }
    .tags {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin: 0 0 18px;
      padding: 0;
      list-style: none;
    }
    .tags li {
      padding: 3px 10px;
      border-radius: 6px;
      background: var(--mist-ui);
      font-size: 14px;
    }
    .links {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 18px;
      margin-top: auto;
    }
    .links a {
      display: inline-block;
      padding: 8px 0;
      color: var(--teal-text);
      font-weight: 600;
    }
  `,
})
export class Projects {
  protected readonly projects = PROJECTS;
}
