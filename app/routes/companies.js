import Route from '@ember/routing/route';
import { service } from '@ember/service';

export default class CompaniesRoute extends Route {
  @service remoteContent;

  // Shows the bundled list at once and the grid's latest list when it
  // arrives (app/services/remote-content.js).
  activate() {
    this.remoteContent.refreshCompanies();
  }
}
