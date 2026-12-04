import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    el = fixture.nativeElement as HTMLElement;
  });

  it('renders the name as the page heading', () => {
    expect(el.querySelector('h1')?.textContent).toContain('Rahul Maheshwad');
  });

  it('draws four stack layers and marks API and Database as learning', () => {
    const layers = [...el.querySelectorAll('.layer')];
    expect(layers.length).toBe(4);
    const learning = layers.filter((l) => l.classList.contains('learning')).map((l) => l.querySelector('h3')?.textContent);
    expect(learning).toEqual(['API', 'Database']);
  });

  it('lists projects and links only the ones with code', () => {
    const projects = el.querySelectorAll('#projects .project');
    expect(projects.length).toBe(5);
    expect(el.querySelectorAll('#projects .building a').length).toBe(0);
    expect(el.querySelector('#projects a[href*="github.com/RahulM021"]')).not.toBeNull();
    expect(el.querySelector('#projects a[href*="bilkul-five.vercel.app"]')).not.toBeNull();
  });

  it('keeps experience to a short summary', () => {
    expect(el.querySelectorAll('#background .row').length).toBe(2);
  });
});
