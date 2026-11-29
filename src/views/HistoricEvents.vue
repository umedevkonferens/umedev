<template>
  <div>
    <HeaderWithPepper header="Historiska träffar" />
    <v-row class="mb-6" justify="start">
      <v-col md="auto" class="content wrapper">
        <img class="group-photo" :src="groupPhoto" alt="Publik på en Umedev-träff" />
        <p>
          UmeDev Communitys historia började med UmeJUG December 2009 som en
          <a href="https://groups.google.com/g/umejug" target="_blank" rel="noopener noreferrer">Google Group</a>.<br>
          Från 2011 till 2016 bloggade vi varje träff på
          <a href="http://umejug.blogspot.se" target="_blank" rel="noopener noreferrer">umejug.blogspot.se</a>.<br>
          Från 2015 till 2026 har UmeJUG och sedan Umedev Community arrangerat {{ meetupEventCount }} träffar via Meetup.<br>
          Totalt har det blivit {{ events.length }} kvällsträffar, lunchträffar, frukostseminarier och heldagsworkshops sedan 2009 – nedan finns
          alla samlade:
        </p>
        <section v-for="group in byYear" :key="group.year">
          <h2 v-if="group.year === firstUmeJugYear" class="era">UmeJUG</h2>
          <h2 class="year">{{ group.year }}</h2>
          <router-link
            v-for="event in group.events"
            :key="event.id"
            :to="{ name: 'historisk-traff', params: { id: event.id } }"
            class="event-card"
          >
            <div class="event-text">
              <div class="event-date">{{ formatDate(event.start, event.datePrecision) }}</div>
              <div class="event-title">{{ event.title }}</div>
              <div class="event-meta" v-if="meta(event)">{{ meta(event) }}</div>
            </div>
            <img
              v-if="event.photos.length"
              class="event-thumb"
              :src="event.photos[0].src"
              alt=""
              loading="lazy"
            />
          </router-link>
        </section>
      </v-col>
    </v-row>
  </div>
</template>

<script lang="ts">
import Vue from 'vue';
import HeaderWithPepper from '../components/HeaderWithPepper.vue';
import { historicEvents, groupPhoto, meetupEventCount } from '../data/historicEvents';
import { HistoricEvent } from '../data/historicEventTypes';
import { formatDate, yearOf } from '../helpers/historicDates';

const UMEJUG_LAST_YEAR = '2023';

export default Vue.extend({
  name: 'HistoricEvents',
  components: { HeaderWithPepper },
  data: () => ({ events: historicEvents, groupPhoto, meetupEventCount }),
  computed: {
    byYear(): { year: string; events: HistoricEvent[] }[] {
      const groups: { year: string; events: HistoricEvent[] }[] = [];
      for (const event of this.events) {
        const year = yearOf(event.start);
        const last = groups[groups.length - 1];
        if (last && last.year === year) {
          last.events.push(event);
        } else {
          groups.push({ year, events: [event] });
        }
      }
      return groups;
    },
    // Träffar till och med 2023 hölls som UmeJUG; 2025 bytte vi namn till Umedev Community.
    firstUmeJugYear(): string | undefined {
      const group = this.byYear.find((g) => g.year <= UMEJUG_LAST_YEAR);
      return group && group.year;
    },
  },
  methods: {
    formatDate,
    meta(event: HistoricEvent): string {
      const place = event.venue ? event.venue.name : event.online ? 'Online' : '';
      const attendees = event.attendees !== null ? `${event.attendees} deltagare` : '';
      return [place, attendees].filter(Boolean).join(' · ');
    },
  },
});
</script>

<style scoped>
.group-photo {
  width: 100%;
  border-radius: 8px;
  margin: 1rem 0;
}
.era {
  font-size: 2.25rem;
  margin-top: 3rem;
}
.year {
  font-size: 1.75rem;
  margin-top: 1.5rem;
  border-bottom: 2px solid #56ab2f;
}
.v-application a.event-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 0.5rem;
  border-bottom: 1px solid #e0e0e0;
  text-decoration: none;
  color: black !important;
}
.event-text {
  flex: 1;
  min-width: 0;
}
.event-date {
  font-size: 0.85rem;
  color: #56ab2f;
  text-transform: uppercase;
  font-weight: bold;
}
.event-title {
  font-size: 1.1rem;
  font-weight: bold;
}
.event-meta {
  font-size: 0.9rem;
  color: #555;
}
.event-thumb {
  width: 120px;
  height: 68px;
  object-fit: cover;
  border-radius: 4px;
  flex-shrink: 0;
}
@media screen and (max-width: 600px) {
  .event-thumb {
    width: 80px;
    height: 45px;
  }
}
</style>
