import { HistoricEvent } from './historicEventTypes';
import { meetupEvents, groupPhoto } from './meetupHistory';
import { umejugBlogEvents, meetupBlogExtras } from './umejugBlogHistory';

export { groupPhoto };

const withBlogExtras = (event: HistoricEvent): HistoricEvent => {
  const extra = meetupBlogExtras[event.id];
  return extra
    ? { ...event, blogPosts: extra.blogPosts, photos: [...event.photos, ...extra.photos] }
    : event;
};

export const meetupEventCount = meetupEvents.length;

// Alla träffar, nyast först: Meetup (2015–) och UmeJUG-bloggen (2011–2015).
export const historicEvents: HistoricEvent[] = [
  ...meetupEvents.map(withBlogExtras),
  ...umejugBlogEvents,
].sort((a, b) => b.start.localeCompare(a.start));
