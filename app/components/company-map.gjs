import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';
import { fn } from '@ember/helper';
import map from '../data/company-map';
import companyLocations from '../data/company-locations';
import companyMapDots, { companyCardId } from '../utils/company-map';

// A world map with the registered companies (@companies, as
// app/utils/companies-from-grid.js makes them). Companies close together share
// a dot with their number in it. Tapping a company's dot scrolls to its card;
// tapping a shared dot lists its companies below the map, each a button that
// scrolls to the card. Companies without a known location are named below the
// map (app/data/company-locations.js adds some the grid lacks).
//
// The map is bundled in the app (app/data/company-map.js), so it works
// offline.
export default class CompanyMap extends Component {
  map = map;

  // The shared dot whose companies are listed below the map.
  @tracked openDot = null;

  get placed() {
    return companyMapDots(this.args.companies, map, companyLocations);
  }

  isOpen = (dot) => dot.label === this.openDot?.label;

  selectDot = (dot, event) => {
    if (event.type === 'keydown' && event.key !== 'Enter' && event.key !== ' ') {
      return;
    }
    event.preventDefault();

    if (dot.count) {
      this.openDot = this.isOpen(dot) ? null : dot;
    } else {
      this.openDot = null;
      this.showCompany(dot.companies[0]);
    }
  };

  showCompany = (company) => {
    const card = document.getElementById(companyCardId(company.name));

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
            <g class="company-map-dot {{if (this.isOpen dot) 'company-map-dot-open'}}">
              <title>{{dot.label}}</title>
              <circle class="company-map-dot-mark" cx={{dot.x}} cy={{dot.y}} r={{if dot.count "10" "6"}} />
              {{#if dot.count}}
                <text class="company-map-dot-count" x={{dot.x}} y={{dot.y}} dy="0.35em">{{dot.count}}</text>
              {{/if}}
              <circle
                class="company-map-dot-target"
                cx={{dot.x}}
                cy={{dot.y}}
                r="16"
                role="button"
                tabindex="0"
                aria-label={{dot.label}}
                {{on "click" (fn this.selectDot dot)}}
                {{on "keydown" (fn this.selectDot dot)}}
              />
            </g>
          {{/each}}
        </svg>
        {{#if this.openDot}}
          <ul class="company-map-list" aria-label="Companies at this dot">
            {{#each this.openDot.companies as |company|}}
              <li><button type="button" {{on "click" (fn this.showCompany company)}}>{{company.name}}</button></li>
            {{/each}}
          </ul>
        {{/if}}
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
