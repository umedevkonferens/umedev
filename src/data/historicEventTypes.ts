export interface BlogPost {
  title: string;
  url: string;
}

export interface HistoricEvent {
  id: string;
  title: string;
  // ISO-datum, med klockslag när det är känt (t.ex. '2014-02-02' eller '2014-02-02T14:00').
  start: string;
  end: string | null;
  // 'month' när bara månaden är känd (start är då den 1:a i månaden).
  datePrecision?: 'day' | 'month';
  venue: { name: string; address: string; city: string } | null;
  online: boolean;
  attendees: number | null;
  hosts: string[];
  description: string;
  photos: { src: string; caption: string }[];
  blogPosts?: BlogPost[];
  // Trådar i e-postlistan groups.google.com/g/umejug.
  groupThreads?: BlogPost[];
}
