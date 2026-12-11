import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SITE, SEETTU, whatsappUrl } from '../../core/site.config';
import { SeoService } from '../../core/seo.service';
import { PageHero } from '../../shared/page-hero/page-hero';
import { Faq } from '../../shared/faq/faq';
import { Products } from '../home/sections/products/products';

/** Keep in step with the plans on seettupro.in (website-v2/app.js PACKAGES in the Seettu Pro project). */
const PLANS = [
  { name: 'Basic', price: '₹299', for: 'A small shop starting its first scheme', items: ['100 members', '2 running schemes', '1 owner, 1 staff', '100 WhatsApp bills a month'] },
  { name: 'Standard', price: '₹599', for: 'A busy counter with staff and a computer', items: ['300 members', '4 running schemes', '2 owners, 3 staff', '300 WhatsApp bills a month'], hl: true },
  { name: 'Premium', price: '₹1,999', for: 'Many schemes, weekly payments, long member lists', items: ['1,000 members', 'Any number of schemes', '3 owners, 10 staff', '1,000 WhatsApp bills a month'] },
  { name: 'Enterprise', price: null, for: 'Large shops and shops with branches', items: ['More than 1,000 members', 'Any number of schemes', 'Any number of owners and staff', 'WhatsApp bills to match your members'] },
];

const FAQS = [
  { q: 'What is Seettu Pro?', a: 'Seettu Pro is record-keeping software for shops that run monthly savings schemes (seettu). It keeps every member\'s card, payments, receipts and reminders on the phone and the shop computer, in English and Tamil.' },
  { q: 'Which shops use it?', a: 'Textile and saree shops, home appliance and furniture shops, vessel shops, sweet shops, supermarkets, mobile phone shops and any other shop that runs a monthly, weekly or festival savings scheme for Deepavali or Pongal.' },
  { q: 'Does Seettu Pro hold or collect members\' money?', a: 'No. Members pay the shop directly, in cash at the counter or by UPI to the shop\'s own UPI ID. Each shop runs its own scheme and is responsible for it; Seettu Pro only keeps the records.' },
  { q: 'Do members need to install an app?', a: 'No. Members open their card in any phone browser with the shop code and their mobile number. An Android app is coming soon on Google Play.' },
  { q: 'How much does it cost?', a: 'Prices are per shop, from ₹299 a month. Members use it free. Every plan starts with 30 days free, with no payment needed to start.' },
  { q: 'Can it carry our shop name and logo?', a: 'Yes. Every shop gets its own name, logo and colour inside Seettu Pro. Larger shops can also ask us for their own branded app.' },
  { q: 'Can we move our existing members?', a: 'Yes. Every plan can import your member list from an Excel sheet, and we can help you move it over from your register.' },
];

@Component({
  selector: 'app-seettu-page',
  imports: [PageHero, Faq, Products],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-hero kicker="Our own product" title="Seettu Pro: savings scheme software for shops"
      intro="Keep every member's card, monthly payment, receipt and overdue month on the phone and the shop computer, in English and Tamil. Members see their own card in any phone browser.">
      <a class="btn btn--accent" [href]="seettu.signup" target="_blank" rel="noopener">Start 30 days free</a>
      <a class="btn btn--ghost" [href]="seettu.url" target="_blank" rel="noopener">Visit seettupro.in</a>
    </app-page-hero>
    <app-products [showHead]="false" />

    <section class="plans" aria-labelledby="sp-plans">
      <div class="plans__head">
        <p class="plans__k">Pricing</p>
        <h2 id="sp-plans">Priced per shop, not per member</h2>
        <p>Members use it free. Every plan starts with 30 days free, with no payment needed to start.</p>
      </div>
      <ul class="plans__grid">
        @for (p of plans; track p.name) {
          <li [class.hl]="p.hl">
            <h3>{{ p.name }}</h3>
            @if (p.price) { <p class="price"><b>{{ p.price }}</b> a month</p> }
            @else { <p class="price"><b>Custom</b> price for your shop</p> }
            <p class="for">{{ p.for }}</p>
            <ul>@for (i of p.items; track i) { <li>{{ i }}</li> }</ul>
          </li>
        }
      </ul>
      <p class="plans__note">Yearly plans get 2 months free. Enterprise is priced for each shop: contact us. GST is extra where it applies. Full details on <a [href]="seettu.url" target="_blank" rel="noopener">seettupro.in</a>.</p>
      <div class="plans__cta">
        <a class="btn btn--accent" [href]="seettu.signup" target="_blank" rel="noopener">Register your shop</a>
        @if (wa) { <a class="btn btn--ghost" [href]="wa" target="_blank" rel="noopener">Ask on WhatsApp</a> }
        @else { <a class="btn btn--ghost" [href]="demoMail">Book a demo</a> }
      </div>
    </section>

    <app-faq [items]="faqs" title="Seettu Pro questions" />
  `,
  styles: `
    :host { display: block; }
    app-products { scroll-margin-top: var(--header-h); }
    .plans { color: #fff; background: var(--c-char); padding: clamp(72px, 9vw, 112px) var(--pad-x); }
    .plans__head { max-width: 640px; margin-bottom: 32px; }
    .plans__k { color: var(--accent, #F5B53A); font-weight: 600; margin: 0 0 8px; }
    .plans__head h2 { margin: 0 0 12px; }
    .plans__head p { margin: 0; opacity: .8; }
    .plans__grid { list-style: none; margin: 0; padding: 0; display: grid; gap: 16px; grid-template-columns: repeat(4, minmax(0, 1fr)); }
    .plans__grid > li { border: 1px solid rgba(255,255,255,.12); border-radius: 16px; padding: 24px; display: flex; flex-direction: column; gap: 8px; }
    .plans__grid > li.hl { border-color: var(--accent, #F5B53A); }
    .plans__grid h3 { margin: 0; font-size: 1.15rem; }
    .price { margin: 0; } .price b { font-size: 1.8rem; font-variant-numeric: tabular-nums; }
    .for { margin: 0 0 4px; opacity: .75; font-size: .95rem; }
    .plans__grid ul { margin: 4px 0 0; padding-left: 18px; display: grid; gap: 6px; font-size: .95rem; }
    .plans__note { margin: 20px 0 0; opacity: .75; font-size: .9rem; } .plans__note a { color: inherit; }
    .plans__cta { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 24px; }
    @media (max-width: 1023px) { .plans__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    @media (max-width: 599px) { .plans__grid { grid-template-columns: 1fr; } }
  `,
})
export class SeettuPage {
  protected readonly faqs = FAQS;
  protected readonly plans = PLANS;
  protected readonly seettu = SEETTU;
  protected readonly wa = whatsappUrl('Hi, I run a shop with a savings scheme and would like to know more about Seettu Pro.');
  protected readonly demoMail = `mailto:${SITE.email}?subject=${encodeURIComponent('Seettu Pro demo')}`;

  constructor() {
    inject(SeoService).setJsonLd('product', {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SoftwareApplication',
          name: 'Seettu Pro',
          url: SEETTU.url,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web browser, Android',
          inLanguage: ['en', 'ta'],
          description: 'Savings scheme and seettu record-keeping software for shops: member cards, monthly instalments, receipts, UPI payment checks, overdue lists and WhatsApp bills, in English and Tamil.',
          offers: { '@type': 'AggregateOffer', priceCurrency: 'INR', lowPrice: '299', highPrice: '1999', offerCount: '3' },
          publisher: { '@id': SITE.siteUrl + '/#org' },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.siteUrl + '/' },
            { '@type': 'ListItem', position: 2, name: 'Seettu Pro', item: SITE.siteUrl + '/products/seettu-pro' },
          ],
        },
      ],
    });
  }
}
