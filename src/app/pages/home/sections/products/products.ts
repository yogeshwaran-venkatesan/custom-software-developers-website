import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, computed, inject, input, signal } from '@angular/core';
import { MotionService } from '../../../../core/motion.service';

import { SITE, SEETTU, whatsappUrl } from '../../../../core/site.config';

/** img: which showcase image; fx/fy: centre of the phone to zoom into (fraction of the image). */
const FEATURES = [
  { img: 'seettu-pro-member', fx: 0.5, fy: 0.46, title: 'Every month at a glance', body: 'Members see paid, overdue and upcoming months on one card, with the balance and next due date, in any phone browser.' },
  { img: 'seettu-pro-member', fx: 0.5, fy: 0.58, title: 'Pay the shop by UPI or cash', body: 'Members pay the shop directly, to the shop\'s own UPI ID or at the counter. Seettu Pro only keeps the record.' },
  { img: 'seettu-pro-member', fx: 0.82, fy: 0.36, title: 'Tamil and English', body: 'Every screen works in English and Tamil, and each person chooses their own language.' },
  { img: 'seettu-pro-member', fx: 0.5, fy: 0.25, title: 'Safe handover', body: 'A private handover code makes sure the goods at the end of the scheme go to the right member.' },
  { img: 'seettu-pro-owner', fx: 0.82, fy: 0.43, title: 'Schemes your way', body: 'Monthly or weekly, any number of months, the same or a different amount each month, grace days and due dates set per scheme.' },
  { img: 'seettu-pro-owner', fx: 0.18, fy: 0.3, title: 'Check UPI, remind, send bills', body: 'Owners check each UPI payment against the shop\'s bank app, remind overdue members and send a WhatsApp bill for every payment.' },
];

const SHOTS = [
  {
    id: 'member', label: 'Member', img: 'seettu-pro-member',
    caption: 'Member screens · any phone browser · English and Tamil',
    alt: 'Seettu Pro member screens on three phones: the My cards list, a Deepavali 2027 card with monthly payment status and handover code, and the same list in Tamil',
  },
  {
    id: 'owner', label: 'Shop owner', img: 'seettu-pro-owner',
    caption: 'Shop owner screens · UPI payment check, collections, overdue reminders and new schemes',
    alt: 'Seettu Pro shop owner screens on three phones: UPI payments to check, the home screen with this month\'s collections and verify UPI, handover and remind overdue buttons, and the new scheme form',
  },
] as const;


@Component({
  selector: 'app-products',
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class Products {
  /** Hide the section title when the page hero already names the product. */
  readonly showHead = input(true);
  protected readonly features = FEATURES;
  /** Feature in focus in the scrollytelling block (desktop). */
  protected readonly feat = signal(0);
  protected readonly focus = computed(() => FEATURES[this.feat()]);

  constructor() {
    const motion = inject(MotionService);
    const host = inject(ElementRef<HTMLElement>);
    const destroyRef = inject(DestroyRef);
    afterNextRender(async () => {
      const kit = await motion.kit();
      if (!kit) return;
      const mm = kit.gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const items = (host.nativeElement as HTMLElement).querySelectorAll<HTMLElement>('.story__list li');
        const triggers = [...items].map((li, i) =>
          kit.ScrollTrigger.create({ trigger: li, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => { if (s.isActive) this.feat.set(i); } }));
        return () => triggers.forEach((t) => t.kill());
      });
      destroyRef.onDestroy(() => mm.revert());
    });
  }
  protected readonly shots = SHOTS;
  protected readonly view = signal<'member' | 'owner'>('member');
  protected readonly shot = computed(() => SHOTS.find((s) => s.id === this.view())!);
  protected readonly seettu = SEETTU;
  protected readonly wa = whatsappUrl('Hi, I run a shop with a savings scheme and would like a demo of Seettu Pro.');
  protected readonly demoMail =
    `mailto:${SITE.email}?subject=${encodeURIComponent('Seettu Pro demo')}&body=${encodeURIComponent('Hi, I run a shop with a savings scheme and would like a demo of Seettu Pro.\n\nShop name:\nCity:\nNumber of members (approx.):')}`;
}
