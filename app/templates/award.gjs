import { pageTitle } from 'ember-page-title';
import Component from '@glimmer/component';
import { service } from '@ember/service';
import awardPhase from 'esug-2027-app/utils/award-phase';
import PageHero from '../components/page-hero';

// The page changes with the submission phase (app/utils/award-phase.js):
//
// - not open yet: "Submission is not open yet." notice, disabled button
// - open:         no notice, button
// - closed:       "Submission is closed." notice, no button
export default class AwardTemplate extends Component {
  @service clock;

  get phase() {
    return awardPhase(this.clock.now());
  }

  get notice() {
    switch (this.phase) {
      case 'not-open':
        return 'Submission is not open yet.';
      case 'closed':
        return 'Submission is closed.';
      default:
        return null;
    }
  }

  get isNotOpen() {
    return this.phase === 'not-open';
  }

  get isOpen() {
    return this.phase === 'open';
  }

  <template>
    {{pageTitle "Technology Award"}}

    <article class="page">
      <PageHero
        @image="/images/tiles/award.jpg"
        @title="Technology Award Competition"
        @backRoute="index"
        @backLabel="Home"
      />
      <h1>Technology Award Competition</h1>
      {{#if this.notice}}
        <p class="page-notice">{{this.notice}}</p>
      {{/if}}

      <p>At ESUG 2027, we organise the 22nd Innovation Technology awards.</p>
      <p>
        Have you developed a cool Smalltalk project you want to share? Developers of any Smalltalk-based software can
        participate.
      </p>

      <p>
        On Tuesday, 6 July 2027, participants will demonstrate their projects in a session where the conference
        attendees vote. A vote consists of providing a top 3 of the favourite demonstrated projects.
      </p>
      <p>
        The results of the vote will be announced at the Awards ceremony during the social event.
      </p>
      <p>
        The top 3 teams with the most innovative software will receive a certificate and financial prizes.
      </p>

      <div class="award-prizes">
        <section class="registration-tier award-prize">
          <img src="/images/awards/award-gold.png" alt="Gold medal" class="award-prize-medal" />
          <p class="registration-tier-price">500,00&nbsp;&euro;</p>
        </section>
        <section class="registration-tier award-prize">
          <img src="/images/awards/award-silver.png" alt="Silver medal" class="award-prize-medal" />
          <p class="registration-tier-price">300,00&nbsp;&euro;</p>
        </section>
        <section class="registration-tier award-prize">
          <img src="/images/awards/award-bronze.png" alt="Bronze medal" class="award-prize-medal" />
          <p class="registration-tier-price">200,00&nbsp;&euro;</p>
        </section>
      </div>

      <section class="registration-tier award-submission">
        <p class="registration-tier-deadline">Submission deadline: 5 July 2027</p>
        {{#if this.isNotOpen}}
          <a class="registration-button" role="link" aria-disabled="true">Submit now</a>
        {{else if this.isOpen}}
          <a
            href="https://app.apptivegrid.de/api/r/684145e69cb3a3a01af31d8f/68652ebe2d7a85cbedf53eb1/BDOmRVrRfuAzfyGa0wADzayepgs79IoG80P499maX34GsvRtXt3"
            class="registration-button"
            target="_blank"
            rel="noopener noreferrer"
          >Submit now</a>
        {{/if}}
      </section>
      <p>
        Before the conference, approved projects will be listed here. After we announce the winners at the social event,
        we will list the winners and all entries here.
      </p>
    </article>

    {{outlet}}
  </template>
}
