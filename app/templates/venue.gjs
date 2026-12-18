import { pageTitle } from 'ember-page-title';
import PageHero from '../components/page-hero';

<template>
  {{pageTitle "Venue"}}

  <article class="page">
    <PageHero @image="/images/tiles/venue.jpg" @title="Conference Venue" @backRoute="index" @backLabel="Home" />
    <h1>Conference Venue</h1>
    <p>
      ESUG 2027 will be hosted at the
      <strong>Vrije Universiteit Brussel (VUB)</strong>, Pleinlaan 2, 1050 Brussels, Belgium.
    </p>
    <h2 class="page-section-heading">Rooms</h2>
    <p>
      The auditoriums are located on floor 0 of buildings D and E, an underground floor. The reception desk is in the
      hallway of both buildings, on the same floor.
    </p>
    <ul class="venue-room-list">
      <li>
        <strong>isLoop 2027</strong>, 3-5 July 2027
        <span class="venue-room-detail">Auditorium
          <strong>E.0.05</strong>
          (100 places)</span>
      </li>
      <li>
        <strong>ESUG 2027</strong>, 6-9 July 2027
        <span class="venue-room-detail">Auditorium
          <strong>D.0.07</strong>
          (140 places)</span>
      </li>
      <li>
        <strong>IWST 2027</strong>, 6-8 July 2027
        <span class="venue-room-detail">Auditorium
          <strong>E.0.05</strong>
          (100 places)</span>
      </li>
    </ul>
    <h2 class="page-section-heading">Campus Map</h2>
    <p>
      General information about the VUB main campus is available on the
      <a
        href="https://www.vub.be/en/about-vub/faculties-institutes-and-campuses/our-campuses/vub-main-campus-brussels/campus-map"
        class="talk-link"
        target="_blank"
        rel="noopener noreferrer"
      >VUB website</a>.
    </p>
    <p>
      <a
        href="https://www.vub.be/sites/default/files/2025-10/ENGLISH_Campus_plan_Main_Campus_Etterbeek_A3_01-10-2025.pdf"
        class="talk-link"
        target="_blank"
        rel="noopener noreferrer"
      >Download the campus map (PDF)</a>, which also includes accessibility information for trains, trams, buses, and
      metro stations.
    </p>
    <p>
      You can also find your way around campus with
      <a
        href="https://use.mazemap.com/#v=1&config=vub&zlevel=2&center=4.395244,50.821980&zoom=17.2&campusid=2114"
        class="talk-link"
        target="_blank"
        rel="noopener noreferrer"
      >MazeMap</a>.
    </p>
    <h2 class="page-section-heading">Reaching the VUB campus</h2>
    <p>
      You can use
      <a
        href="https://www.google.com/maps/search/vub+etterbeek/@50.821511,4.394628,91m"
        class="talk-link"
        target="_blank"
        rel="noopener noreferrer"
      >Google Maps</a>
      to find the best route to the VUB campus.
    </p>
    <p>
      The
      <a
        href="https://www.vub.be/en/about-vub/faculties-institutes-and-campuses/our-campuses/vub-main-campus-brussels/campus-map"
        class="talk-link"
        target="_blank"
        rel="noopener noreferrer"
      >campus map</a>
      shows all metro stations, train stations, bus stops and tram stops around the VUB campus.
    </p>
    <p>
      The VUB website has a
      <a
        href="https://www.vub.be/en/about-vub/faculties-institutes-and-campuses/our-campuses/vub-main-campus-brussels/directions"
        class="talk-link"
        target="_blank"
        rel="noopener noreferrer"
      >guide to reaching the campus</a>
      by all modes of transport.
    </p>
    <h3 class="page-subsection-heading">By metro, bus and tram</h3>
    <p>
      The
      <a href="https://www.stib-mivb.be/home" class="talk-link" target="_blank" rel="noopener noreferrer">MIVB/STIB</a>
      runs the metro, the buses and the trams in Brussels. They have an app in the
      <a
        href="https://apps.apple.com/be/app/stib-mivb/id1325048789"
        class="talk-link"
        target="_blank"
        rel="noopener noreferrer"
      >App Store</a>
      and
      <a
        href="https://play.google.com/store/apps/details?id=be.stib.mivb.mobile&hl=en"
        class="talk-link"
        target="_blank"
        rel="noopener noreferrer"
      >Google Play</a>.
    </p>
    <p>
      If you stay in the centre of Brussels near a metro station, taking metro line 5 will probably be the fastest way
      to reach the campus. There are three metro stations in the campus neighbourhood. It takes 20 minutes to reach the
      conference venue from Pétillon, Hankar, or Delta metro stations.
    </p>
    <h3 class="page-subsection-heading">By train</h3>
    <p>
      The
      <a
        href="https://www.belgiantrain.be/en/"
        class="talk-link"
        target="_blank"
        rel="noopener noreferrer"
      >NMBS/SNCB</a>
      is the Belgian railway company. They have an app in the
      <a
        href="https://apps.apple.com/be/app/nmbs-trein-info-tickets/id1504870215"
        class="talk-link"
        target="_blank"
        rel="noopener noreferrer"
      >App Store</a>
      and
      <a
        href="https://play.google.com/store/apps/details?id=be.sncbnmbs.b2cmobapp&hl=en"
        class="talk-link"
        target="_blank"
        rel="noopener noreferrer"
      >Google Play</a>.
    </p>
    <p>
      It is a ten-minute walk from Etterbeek station to reach the conference venue.
    </p>
    <h3 class="page-subsection-heading">By car</h3>
    <p>
      Enter the VUB campus via entrance 6 or 8, then follow the signs to the paid parking lots. All parking information
      is available on the
      <a
        href="https://www.vub.be/en/about-vub/faculties-institutes-and-campuses/our-campuses/vub-main-campus-brussels/parking-vub-main-campus"
        class="talk-link"
        target="_blank"
        rel="noopener noreferrer"
      >VUB website</a>.
    </p>
    <h2 class="page-section-heading">Rules and Regulations</h2>
    <p>
      Smoking and vaping are strictly prohibited inside all VUB buildings. If you smoke or vape outside, please dispose
      of cigarettes in the designated waste facilities provided on campus.
    </p>
    <p>
      Under Belgian law, smoking and vaping are prohibited within a 10-metre radius of the entrances and exits of
      educational institutions. The smoking and vaping ban applies to all entrances and exits—including emergency
      exits—of any publicly accessible institution subject to the ban. The ban applies at all times and to everyone,
      except casual passers-by.
    </p>
    <p>
      The Belgian federal government plans to prohibit smoking and vaping on and near public terraces. Originally
      scheduled to enter into force on 1 January 2027, this measure has been postponed. A new implementation date has
      not yet been announced.
    </p>
  </article>

  {{outlet}}
</template>
