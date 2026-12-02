import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EDUCATION, EXPERIENCE } from '../../data/profile';

@Component({
  selector: 'app-background',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="band" id="background" aria-labelledby="bg-title">
      <div class="wrap">
        <h2 class="sec" id="bg-title">Background</h2>
        <dl>
          <div class="row">
            <dt>{{ xp.period }}</dt>
            <dd>
              <h3>{{ xp.role }}, {{ xp.company }}</h3>
              <p>{{ xp.summary }}</p>
              <p class="products">Products: {{ xp.products.join(', ') }}</p>
            </dd>
          </div>
          <div class="row">
            <dt>{{ edu.period }}</dt>
            <dd>
              <h3>{{ edu.school }}</h3>
              <p>{{ edu.degree }}, {{ edu.grade }}</p>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  `,
  styles: `
    #background {
      padding-top: 0;
    }
    dl {
      margin: 0;
      max-width: 860px;
    }
    .row {
      display: grid;
      grid-template-columns: 11em minmax(0, 1fr);
      gap: 4px 24px;
      padding: 20px 0;
      border-top: 1px solid var(--line);
    }
    dt {
      color: var(--soft);
      font-variant-numeric: tabular-nums;
    }
    dd {
      margin: 0;
    }
    h3 {
      margin: 0 0 6px;
      font-size: 19px;
    }
    p {
      max-width: 62ch;
      margin: 0;
    }
    .products {
      margin-top: 6px;
      color: var(--soft);
      font-size: 15px;
    }
    @media (max-width: 600px) {
      .row {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `,
})
export class Background {
  protected readonly xp = EXPERIENCE;
  protected readonly edu = EDUCATION;
}
