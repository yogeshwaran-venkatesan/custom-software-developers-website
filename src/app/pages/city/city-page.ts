import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { SeoService } from '../../core/seo.service';
import { SERVICES, SITE } from '../../core/site.config';
import { ALL_BUSINESSES, ALL_SOFTWARE, POPULAR_SOFTWARE, CITY_PAGES, cityPath } from '../../core/locations.data';
import { PageHero } from '../../shared/page-hero/page-hero';
import { CtaBand } from '../../shared/cta-band/cta-band';
import { Faq } from '../../shared/faq/faq';

/** One component for every /software-company-<city> page; the route data `city` (slug) selects the content. */
@Component({
  selector: 'app-city-page',
  imports: [RouterLink, PageHero, CtaBand, Faq],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let c = page();
    <app-page-hero [kicker]="c.kicker ?? 'Software company · ' + c.city + ', ' + c.region"
      [title]="'Software company in ' + c.city" [intro]="c.intro">
      <a class="btn btn--accent" routerLink="/contact">Discuss your project</a>
      <a class="btn btn--ghost" routerLink="/services">See all services</a>
    </app-page-hero>

    <section class="lc" aria-labelledby="lc-title">
      <h2 id="lc-title">Built for how {{ c.city }} does business</h2>
      <div>
        <p>{{ c.local }}</p>
      </div>
    </section>

    <section class="uc" aria-labelledby="uc-title">
      <h2 id="uc-title">What we build for {{ c.city }} businesses</h2>
      <ul class="grid">
        @for (u of c.useCases; track u.title; let n = $index) {
          <li><span class="mono">{{ (n + 1).toString().padStart(2, '0') }}</span><h3>{{ u.title }}</h3><p>{{ u.body }}</p></li>
        }
      </ul>
    </section>

    <section class="all" aria-labelledby="all-title">
      <div class="all__head">
        <h2 id="all-title">Every kind of software, for every {{ c.city }} business</h2>
        <p>Whatever your business and whatever you need, we design and build it from scratch: websites, mobile apps, business software and AI-integrated technology.</p>
      </div>
      <ul class="sw">
        @for (w of software; track w.title) {
          <li><h3>{{ w.title }}</h3><p>{{ w.items }}</p></li>
        }
      </ul>
      <div class="biz">
        <span class="mono">For every business</span>
        <ul>@for (b of businesses; track b) { <li>{{ b }}</li> }</ul>
      </div>
      <div class="biz pop">
        <h3 class="mono">Popular software we build in {{ c.city }}</h3>
        <ul>@for (b of popular; track b) { <li>{{ b }}</li> }</ul>
      </div>
    </section>

    <section class="why" aria-labelledby="why-title">
      <h2 id="why-title">Why {{ c.city }} businesses work with Menvexa</h2>
      <ul>
        <li><b>100% source code ownership.</b> Code, database and logins are handed over in your name.</li>
        <li><b>No monthly licence lock-in.</b> You pay for the build, not rent for your own software.</li>
        <li><b>Milestone payments.</b> Pay against working, agreed milestones.</li>
        <li><b>Support after launch.</b> AMC for fixes, updates, backups and small improvements.</li>
      </ul>
    </section>

    <nav class="svc" aria-label="Services">
      <span class="mono">Services in {{ c.city }}</span>
      <ul>
        @for (s of services; track s.path) {
          <li><a [routerLink]="s.path"><b>{{ s.letter }}</b>{{ s.label }}</a></li>
        }
      </ul>
    </nav>

    <app-faq [items]="c.faqs" [title]="'Questions from ' + c.city + ' businesses'" />

    <nav class="near" aria-label="Nearby areas">
      <span class="mono">Also serving</span>
      <ul>
        @for (n of nearby(); track n.slug) {
          <li><a [routerLink]="path(n.slug)">Software company in {{ n.city }}</a></li>
        }
      </ul>
    </nav>

    <app-cta-band [title]="ctaTitle()" />
  `,
  styles: `
    :host { display: block; }
    h2 { font-size: clamp(1.8rem, 1rem + 2.2vw, 2.8rem); line-height: 1.05; }
    .lc { background: var(--c-alab); padding: clamp(64px, 8vw, 96px) var(--pad-x) 0; display: grid; grid-template-columns: 0.8fr 1.4fr; gap: 24px clamp(32px, 6vw, 96px);
      p { color: var(--c-ink-2); font-size: 1.08rem; max-width: 64ch; }
}
    .uc { background: var(--c-alab); padding: clamp(56px, 7vw, 96px) var(--pad-x);
      h2 { margin-bottom: 32px; } }
    .grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px;
      li { background: var(--c-card); border: 1px solid var(--c-line); border-radius: 20px; padding: 28px; }
      .mono { color: var(--c-accent-h); }
      h3 { font-size: 1.25rem; margin: 18px 0 8px; }
      p { color: var(--c-ink-2); font-size: 15px; } }
    .all { background: var(--c-card); border-top: 1px solid var(--c-line); border-bottom: 1px solid var(--c-line); padding: clamp(56px, 7vw, 96px) var(--pad-x); margin-bottom: clamp(56px, 7vw, 96px);
      .all__head { display: grid; grid-template-columns: 0.8fr 1.4fr; gap: 16px clamp(32px, 6vw, 96px); align-items: end; margin-bottom: 32px;
        p { color: var(--c-ink-2); font-size: 1.05rem; max-width: 60ch; } } }
    .sw { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(5, 1fr); gap: 14px;
      li { background: var(--c-bg); border: 1px solid var(--c-line); border-radius: 18px; padding: 22px; border-top: 2px solid var(--c-accent); }
      h3 { font-size: 1.05rem; margin-bottom: 8px; }
      p { color: var(--c-ink-2); font-size: 14px; line-height: 1.55; } }
    .biz { margin-top: 28px; display: flex; flex-wrap: wrap; gap: 12px 18px; align-items: center;
      .mono { color: var(--c-ink-2); }
      ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; }
      li { font-size: 14px; padding: 8px 14px; border-radius: 999px; border: 1px solid var(--c-line); color: var(--c-ink); } }
    .pop { padding-top: 24px; border-top: 1px solid var(--c-line);
      h3.mono { width: 100%; font: 500 12px var(--f-mono); letter-spacing: .08em; text-transform: uppercase; color: var(--c-accent); }
      li { background: var(--c-bg); font-size: 13.5px; } }
    .why { background: var(--c-alab); padding: 0 var(--pad-x) clamp(56px, 7vw, 96px); display: grid; grid-template-columns: 0.8fr 1.4fr; gap: 24px clamp(32px, 6vw, 96px);
      ul { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--c-line); }
      li { padding: 16px 0 16px 30px; border-bottom: 1px solid var(--c-line); position: relative; color: var(--c-ink-2);
        &::before { content: ''; position: absolute; left: 0; top: 25px; width: 10px; height: 10px; background: var(--c-accent); }
        b { color: var(--c-ink); font-weight: 600; } } }
    .svc, .near { background: var(--c-card); border-top: 1px solid var(--c-line); padding: 32px var(--pad-x);
      display: flex; flex-wrap: wrap; gap: 16px 28px; align-items: center;
      .mono { color: var(--c-ink-2); }
      ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 10px; }
      a { display: inline-flex; gap: 10px; align-items: center; min-height: 44px; padding: 0 16px; border: 1px solid var(--c-line);
        border-radius: 999px; color: var(--c-ink); text-decoration: none; font-weight: 500;
        &:hover { border-color: var(--c-accent); } } }
    .svc a { padding-left: 6px; }
    .svc b { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; background: var(--c-char); color: var(--c-accent); font: 800 14px var(--f-disp); }
    @media (max-width: 1279px) { .sw { grid-template-columns: repeat(3, 1fr); } }
    @media (max-width: 1023px) { .lc, .why, .all .all__head { grid-template-columns: 1fr; } .grid { grid-template-columns: 1fr; } .sw { grid-template-columns: 1fr 1fr; } }
    @media (max-width: 560px) { .sw { grid-template-columns: 1fr; } }
  `,
})
export class CityPage {
  private readonly slug = toSignal(inject(ActivatedRoute).data.pipe(map((d) => d['city'] as string)), { initialValue: CITY_PAGES[0].slug });
  protected readonly page = computed(() => CITY_PAGES.find((c) => c.slug === this.slug()) ?? CITY_PAGES[0]);
  protected readonly nearby = computed(() => this.page().nearby.map((s) => CITY_PAGES.find((c) => c.slug === s)!).filter(Boolean));
  protected readonly ctaTitle = computed(() => `Let's build for your ${this.page().city} business`);
  protected readonly services = SERVICES;
  protected readonly software = ALL_SOFTWARE;
  protected readonly businesses = ALL_BUSINESSES;
  protected readonly popular = POPULAR_SOFTWARE;
  protected readonly path = cityPath;

  constructor() {
    const seo = inject(SeoService);
    // LocalBusiness-style Service + breadcrumb for this city.
    effect(() => {
      const c = this.page();
      const url = SITE.siteUrl + cityPath(c.slug);
      const place = c.placeType === 'State'
        ? { '@type': 'State', name: c.city, containsPlace: c.alt.map((name) => ({ '@type': 'City', name })) }
        : { '@type': 'City', name: c.city, alternateName: c.alt, containedInPlace: { '@type': 'AdministrativeArea', name: c.region } };
      seo.setJsonLd('city', {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Service', name: `Software development in ${c.city}`, serviceType: 'Custom software development',
            description: c.intro, url, areaServed: place, provider: { '@id': SITE.siteUrl + '/#org' },
            hasOfferCatalog: { '@type': 'OfferCatalog', name: `Software for ${c.city} businesses`,
              itemListElement: c.useCases.map((u) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: u.title } })) },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.siteUrl + '/' },
              { '@type': 'ListItem', position: 2, name: `Software company in ${c.city}`, item: url },
            ],
          },
        ],
      });
    });
  }
}
