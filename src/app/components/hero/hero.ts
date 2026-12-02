import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROFILE, STACK } from '../../data/profile';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly p = PROFILE;
  protected readonly stack = STACK;
}
