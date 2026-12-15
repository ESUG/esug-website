import Component from '@glimmer/component';
import { on } from '@ember/modifier';
import { fn } from '@ember/helper';
import map from '../data/company-map';
import companyMapDots, { companyCardId } from '../utils/company-map';

// A map of Europe with a dot for each registered company with a location
// (@companies, as app/utils/companies-from-grid.js makes them). Tapping a dot
// scrolls to that company's card, or to the first of the companies it stands
// for. Companies located outside the map are named below it.
//
// The map is bundled in the app (app/data/company-map.js), so it works
// offline.
export default class CompanyMap extends Component {
  map = map;

  get placed() {
    return companyMapDots(this.args.companies, map);
  }

  showCompany = (dot, event) => {
    if (event.type === 'keydown' && event.key !== 'Enter' && event.key !== ' ') {
      return;
    }
    event.preventDefault();

    const card = document.getElementById(companyCardId(dot.companies[0].name));

    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      card.classList.remove('company-card-highlight');
      // Restarts the highlight animation when the same dot is tapped again.
      void card.offsetWidth;
      card.classList.add('company-card-highlight');
    }
  };

  <template>
    {{#if this.placed.dots.length}}
      <figure class="company-map">
        <svg viewBox="0 0 {{this.map.width}} {{this.map.height}}" role="group" aria-label="Map of company locations">
          <path class="company-map-land" d={{this.map.land}} />
          <path class="company-map-borders" d={{this.map.borders}} />
          {{#each this.placed.dots as |dot|}}
            <g class="company-map-dot">
              <title>{{dot.label}}</title>
              <circle class="company-map-dot-mark" cx={{dot.x}} cy={{dot.y}} r="9" />
              <circle
                class="company-map-dot-target"
                cx={{dot.x}}
                cy={{dot.y}}
                r="22"
                role="button"
                tabindex="0"
                aria-label={{dot.label}}
                {{on "click" (fn this.showCompany dot)}}
                {{on "keydown" (fn this.showCompany dot)}}
              />
            </g>
          {{/each}}
        </svg>
        {{#if this.placed.elsewhere.length}}
          <figcaption>
            Not on this map:
            {{#each this.placed.elsewhere as |company index|}}{{if index ", "}}{{company.name}}{{/each}}.
          </figcaption>
        {{/if}}
      </figure>
    {{/if}}
  </template>
}
