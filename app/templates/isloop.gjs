import { pageTitle } from 'ember-page-title';
import currentEdition from '../data/current-edition';
import PageHero from '../components/page-hero';

<template>
  {{pageTitle "isLoop"}}

  <article class="page">
    <PageHero
      @image="/images/tiles/isloop.jpg"
      @title="International School on Live Object-Oriented Programming"
      @backRoute="index"
      @backLabel="Home"
    />
    <h1>International School on Live Object-Oriented Programming</h1>

    <p>
      isLoop is a three-day, hands-on summer school on
      <a href="https://pharo.org/" class="talk-link" target="_blank" rel="noopener noreferrer">Pharo</a>
      and live object-oriented programming.
    </p>
    <p>
      You learn by doing: short lectures, plenty of practice and continuous feedback. The focus is on understanding how
      objects, tools and the live environment work together. Whether you’re new to Pharo or already an experienced
      developer, you’ll leave with new skills, better habits and new connections in the community.
    </p>
    <p>
      Please refer to the
      <a href="https://isloop.pharo.org/2027-brussels/" class="talk-link" target="_blank" rel="noopener noreferrer">isLoop website</a>
      for information on the summer school.
    </p>

    <h2 class="page-section-heading">Important dates</h2>
    <p>
      <strong>Registration deadline:</strong>
      15 May
      {{currentEdition.year}}
    </p>
    <p>Places are limited, so register early.</p>
  </article>

  {{outlet}}
</template>
