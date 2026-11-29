import { HistoricEvent } from './historicEventTypes';
import { meetupEvents, groupPhoto } from './meetupHistory';
import { umejugBlogEvents, meetupBlogExtras } from './umejugBlogHistory';
import { umejugGroupEvents, groupExtras } from './umejugGroupHistory';

export { groupPhoto };

const withBlogExtras = (event: HistoricEvent): HistoricEvent => {
  const extra = meetupBlogExtras[event.id];
  return extra
    ? { ...event, blogPosts: extra.blogPosts, photos: [...event.photos, ...extra.photos] }
    : event;
};

// E-postlistan ger trådlänkar och ibland exakt datum/plats till träffar från bloggen och Meetup.
const withGroupExtras = (event: HistoricEvent): HistoricEvent => {
  const extra = groupExtras[event.id];
  return extra ? { ...event, ...extra } : event;
};

export const meetupEventCount = meetupEvents.length;

// Alla träffar, nyast först: Meetup (2015–), UmeJUG-bloggen (2011–2015) och e-postlistan (2009–2013).
export const historicEvents: HistoricEvent[] = [
  ...meetupEvents.map(withBlogExtras),
  ...umejugBlogEvents,
  ...umejugGroupEvents,
]
  .map(withGroupExtras)
  .sort((a, b) => b.start.localeCompare(a.start));
