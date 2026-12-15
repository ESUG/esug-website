import { pageTitle } from 'ember-page-title';
import Component from '@glimmer/component';
import { service } from '@ember/service';
import { on } from '@ember/modifier';
import { oldCompanies, NEW_COMPANY_FORM_URL } from 'esug-2027-app/data/companies';
import PageHero from '../components/page-hero';
import CompanyMap from '../components/company-map';
import { companyCardId } from '../utils/company-map';

// The registered companies are the grid's latest list when the app could
// read it, else the snapshot bundled in the app
// (app/services/remote-content.js).
//
// Each company's logo sits on the left. Without a logo, or when it can't be
// loaded (logos are hosted by ApptiveGrid, so not offline), the space stays
// empty, so the company details still line up.
//
// Above the list, a map shows where the companies with a known location are
// (app/components/company-map.gjs).

export default class CompaniesTemplate extends Component {
  @service remoteContent;

  hideBrokenLogo = (event) => {
    event.target.closest('.company-logo')?.classList.add('company-logo-missing');
  };

  <template>
    {{pageTitle "Companies"}}

    <article class="page">
      <PageHero @image="/images/tiles/companies.jpg" @title="Companies" @backRoute="index" @backLabel="Home" />
      <h1>Companies</h1>

      <p>This is a list of companies worldwide that use Smalltalk.</p>
      <p>To add your company to this list, use this button:</p>
      {{! The form opens in the browser (Safari/Chrome in the native apps, a new
      tab on the web) rather than inside the app, so the app itself collects no
      data -- see PROJECT-SUMMARY.md, "Companies form opens in the browser". }}
      <a href={{NEW_COMPANY_FORM_URL}} class="registration-button" target="_blank" rel="noopener noreferrer">New Company</a>

      <h2 class="page-section-heading">Registered Companies</h2>
      <CompanyMap @companies={{this.remoteContent.companies}} />
      <div class="publication-list">
        {{#each this.remoteContent.companies as |company|}}
          <div class="publication-card company-card" id={{companyCardId company.name}}>
            <div class="company-logo {{unless company.logo 'company-logo-missing'}}">
              {{#if company.logo}}
                <img src={{company.logo}} alt="" loading="lazy" {{on "error" this.hideBrokenLogo}} />
              {{/if}}
            </div>
            <div class="company-details">
              <p class="publication-title">{{company.name}}</p>
              {{#if company.url}}
                <p class="publication-url">
                  <a
                    href={{company.url}}
                    class="talk-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >{{company.url}}</a>
                </p>
              {{/if}}
              {{#if company.dialects.length}}
                <p class="company-dialects">
                  {{#each company.dialects as |dialect|}}
                    <span class="company-dialect">{{dialect}}</span>
                  {{/each}}
                </p>
              {{/if}}
            </div>
          </div>
        {{/each}}
      </div>

      <h2 class="page-section-heading">Old Entries</h2>
      <p>
        If your company is listed below, please submit it again via the button above.
      </p>
      <div class="company-groups">
        {{#each oldCompanies as |group|}}
          <h3>{{group.country}}</h3>
          <ul>
            {{#each group.companies as |company|}}
              <li>
                {{#if company.url}}
                  <a
                    href={{company.url}}
                    class="talk-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >{{company.name}}</a>
                {{else}}
                  {{company.name}}
                {{/if}}
                {{#if company.note}}
                  <span class="company-note">– {{company.note}}</span>
                {{/if}}
              </li>
            {{/each}}
          </ul>
        {{/each}}
      </div>
    </article>

    {{outlet}}
  </template>
}
