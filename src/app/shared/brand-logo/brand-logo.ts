import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Menvexa M mark (owner-supplied logo, cropped) + "MENVEXA" wordmark with "TECH SOLUTIONS" beneath. */
@Component({
  selector: 'app-brand-logo',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="logo" routerLink="/" aria-label="Menvexa Tech Solutions, home">
      <picture>
        <source srcset="/img/logo-mark.webp" type="image/webp" />
        <img class="mark" src="/img/logo-mark.png" alt="" width="44" height="44" />
      </picture>
      <span class="txt">
        <span class="word" [class.word--lg]="size() === 'lg'"><span class="name">MENVEXA</span><span class="sub">TECH SOLUTIONS</span></span>
        @if (slogan()) { <span class="slogan">{{ slogan() }}</span> }
      </span>
    </a>
  `,
  styles: `
    .logo { display: inline-flex; align-items: center; gap: 12px; text-decoration: none; color: #fff; }
    picture { display: contents; }
    .mark { width: 44px; height: 44px; flex: none; border-radius: 11px; box-shadow: 0 0 0 1px #262422, 0 6px 18px rgba(245, 181, 58, .22); }
    /* MENVEXA in the logo's gold (metallic gradient), TECH SOLUTIONS in bright silver: both stand off the dark header */
    .word { white-space: nowrap; line-height: 1; font-family: var(--f-disp); font-weight: 800; font-size: 20px; letter-spacing: .1em; color: #fff; }
    .name { background: linear-gradient(180deg, #ffe08a 0%, #f5b53a 55%, #d98f1c 100%); -webkit-background-clip: text; background-clip: text;
      color: transparent; filter: drop-shadow(0 0 14px rgba(245, 181, 58, .28)); }
    .sub { font-weight: 600; font-size: .8em; letter-spacing: .14em; color: #e9e6e1; margin-left: .25em; }
    @media (max-width: 480px) { .word { font-size: 16px; letter-spacing: .07em; } .mark { width: 38px; height: 38px; border-radius: 9px; } }
    .word--lg { font-size: 23px; }
    .txt { display: flex; flex-direction: column; gap: 6px; }
    .slogan { font: 500 10.5px/1 var(--f-mono); letter-spacing: .16em; text-transform: uppercase; color: #b3aea7; white-space: nowrap; }
    @media (max-width: 480px) { .slogan { display: none; } }
  `,
})
export class BrandLogo {
  readonly size = input<'md' | 'lg'>('md');
  /** Optional small line under the wordmark (the header passes SITE.slogan). */
  readonly slogan = input('');
}
