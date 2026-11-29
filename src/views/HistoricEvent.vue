<template>
  <div>
    <v-row class="mb-6" justify="start">
      <v-col md="auto" class="content wrapper">
        <router-link to="/historiska-traffar" class="back">← Historiska träffar</router-link>
        <div v-if="!event">
          <h1>Träffen hittades inte</h1>
          <p>Det finns ingen historisk träff med det här id:t.</p>
        </div>
        <article v-else>
          <div class="event-date">{{ formatDate(event.start, event.datePrecision) }}</div>
          <h1>{{ event.title }}</h1>

          <dl class="facts">
            <template v-if="event.hosts.length">
              <dt>Värd</dt>
              <dd>{{ event.hosts.join(', ') }}</dd>
            </template>
            <dt>Tid</dt>
            <dd>{{ when }}</dd>
            <template v-if="event.venue || event.online">
              <dt>Plats</dt>
              <dd v-if="event.venue">
                {{ event.venue.name }}<span v-if="address">, {{ address }}</span>
              </dd>
              <dd v-else>Online</dd>
            </template>
            <template v-if="event.attendees !== null">
              <dt>Deltagare</dt>
              <dd>{{ event.attendees }}</dd>
            </template>
          </dl>

          <h2>Detaljer</h2>
          <div class="description" v-html="descriptionHtml"></div>

          <template v-if="event.blogPosts && event.blogPosts.length">
            <h2>På UmeJUG-bloggen</h2>
            <ul class="blog-posts">
              <li v-for="post in event.blogPosts" :key="post.url">
                <a :href="post.url" target="_blank" rel="noopener noreferrer">{{ post.title }}</a>
              </li>
            </ul>
          </template>

          <template v-if="event.groupThreads && event.groupThreads.length">
            <h2>I UmeJUG:s e-postlista</h2>
            <ul class="blog-posts">
              <li v-for="thread in event.groupThreads" :key="thread.url">
                <a :href="thread.url" target="_blank" rel="noopener noreferrer">{{ thread.title }}</a>
              </li>
            </ul>
          </template>

          <template v-if="event.photos.length">
            <h2>Bilder</h2>
            <div class="photos">
              <figure v-for="photo in event.photos" :key="photo.src">
                <a :href="photo.src" target="_blank" rel="noopener">
                  <img :src="photo.src" :alt="photo.caption || event.title" loading="lazy" />
                </a>
                <figcaption v-if="photo.caption">{{ photo.caption }}</figcaption>
              </figure>
            </div>
          </template>
        </article>
      </v-col>
    </v-row>
  </div>
</template>

<script lang="ts">
import Vue from 'vue';
import { historicEvents } from '../data/historicEvents';
import { HistoricEvent } from '../data/historicEventTypes';
import { formatDate, formatTime, hasTime } from '../helpers/historicDates';
import { renderMarkdown } from '../helpers/simpleMarkdown';

export default Vue.extend({
  name: 'HistoricEvent',
  computed: {
    event(): HistoricEvent | undefined {
      return historicEvents.find((e) => e.id === this.$route.params.id);
    },
    address(): string {
      const v = this.event && this.event.venue;
      if (!v) return '';
      // Meetup lägger ibland platsnamnet först i adressen – undvik dubbletter.
      const address = v.address.startsWith(v.name + ',') ? v.address.slice(v.name.length + 1).trim() : v.address;
      return [address, v.city].filter((s) => s && s !== v.name).join(', ');
    },
    when(): string {
      const e = this.event;
      if (!e) return '';
      const date = formatDate(e.start, e.datePrecision);
      if (!hasTime(e.start)) return date;
      const end = e.end && hasTime(e.end) ? `–${formatTime(e.end)}` : '';
      return `${date}, ${formatTime(e.start)}${end}`;
    },
    descriptionHtml(): string {
      return this.event ? renderMarkdown(this.event.description) : '';
    },
  },
  methods: { formatDate, formatTime },
});
</script>

<style scoped>
.back {
  display: inline-block;
  margin-top: 1.5rem;
}
.event-date {
  margin-top: 1.5rem;
  font-size: 0.9rem;
  color: #56ab2f;
  text-transform: uppercase;
  font-weight: bold;
}
h1 {
  font-size: 2rem;
  line-height: 2.5rem;
  margin-top: 0.25rem;
}
h2 {
  margin-top: 1.5rem;
}
.facts {
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: 0.25rem 1rem;
  margin: 1rem 0;
  padding: 1rem;
  background: rgba(86, 171, 47, 0.1);
  border-radius: 8px;
}
.facts dt {
  font-weight: bold;
}
.facts dd {
  margin: 0;
}
.description {
  overflow-wrap: anywhere;
}
.photos {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 0.75rem;
}
.photos figure {
  margin: 0;
}
.photos a {
  padding: 0;
  display: block;
}
.photos img {
  width: 100%;
  border-radius: 4px;
  display: block;
}
.photos figcaption {
  font-size: 0.85rem;
  color: #555;
}
</style>
