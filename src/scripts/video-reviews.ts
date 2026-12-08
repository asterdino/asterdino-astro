/**
 * Video reviews under the client results.
 *
 * Rules:
 *  - every story plays muted on a loop (unless the visitor paused the open one)
 *  - click a story → it opens (wider) and restarts from the beginning with
 *    sound; the story that was open (playing or paused) goes back to muted
 *    autoplay
 *  - click the open story → pause; again → resume
 *  - close button / Esc → back to the default layout, everything muted and
 *    playing
 *  - off screen or in a background tab, all videos pause; back, they resume
 *    one at a time (RESUME_STAGGER apart) so the decoders don't all wake in
 *    the same frame
 *  - portrait recordings get .is-portrait, so a card wider than the video
 *    shows the whole frame instead of a crop
 *
 * Markup: a [data-video-reviews] row of [data-review="<name>"] cards, each
 * with a [data-review-video], a [data-review-hit] button, a
 * [data-review-close] button and a [data-review-progress] bar.
 */
import { prefersReducedMotion } from './utils';

/** Delay between videos waking up again, in ms. */
const RESUME_STAGGER = 150;
/** Keep in step with the phone breakpoint in VideoReviews.astro. */
const PHONE_QUERY = '(max-width: 767px)';

interface Story {
  card: HTMLElement;
  video: HTMLVideoElement;
  hit: HTMLButtonElement;
  bar: HTMLElement | null;
  name: string;
}

export function initVideoReviews(): void {
  document.querySelectorAll<HTMLElement>('[data-video-reviews]').forEach((row) => {
    if (row.dataset.reviewsReady) return;
    row.dataset.reviewsReady = 'true';
    setup(row);
  });
}

function setup(row: HTMLElement): void {
  const stories: Story[] = [...row.querySelectorAll<HTMLElement>('[data-review]')].flatMap((card) => {
    const video = card.querySelector<HTMLVideoElement>('[data-review-video]');
    const hit = card.querySelector<HTMLButtonElement>('[data-review-hit]');
    if (!video || !hit) return [];
    return [
      {
        card,
        video,
        hit,
        bar: card.querySelector<HTMLElement>('[data-review-progress]'),
        name: card.dataset.review ?? '',
      },
    ];
  });
  if (!stories.length) return;

  let active = -1;
  let paused = false;
  let onScreen = false;

  const label = (story: Story, index: number) => {
    const state = index !== active ? 'Play' : paused ? 'Resume' : 'Pause';
    story.hit.setAttribute('aria-label', `${state} ${story.name}’s story`);
  };

  const play = (story: Story) => {
    if (!onScreen || document.hidden) return;
    story.video.play().catch(() => {});
  };

  /** Back to the muted, looping background state */
  const toBackground = (index: number) => {
    const story = stories[index];
    story.card.classList.remove('is-active', 'is-paused');
    story.video.muted = true;
    story.bar?.style.setProperty('scale', '0 1');
    play(story);
    label(story, index);
  };

  const open = (index: number) => {
    const story = stories[index];
    const previous = active;
    active = index;
    paused = false;
    if (previous >= 0 && previous !== index) toBackground(previous);
    row.classList.add('has-active');
    story.card.classList.add('is-active');
    story.card.classList.remove('is-paused');
    // From the beginning, with sound
    story.video.currentTime = 0;
    story.video.muted = false;
    play(story);
    stories.forEach(label);
    updateProgressLoop();
    if (window.matchMedia(PHONE_QUERY).matches) {
      story.card.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  };

  const close = () => {
    if (active < 0) return;
    const index = active;
    active = -1;
    paused = false;
    row.classList.remove('has-active');
    toBackground(index);
    stories[index].hit.focus({ preventScroll: true });
  };

  const onHit = (index: number) => {
    if (index !== active) return open(index);
    const story = stories[index];
    paused = !paused;
    story.card.classList.toggle('is-paused', paused);
    if (paused) story.video.pause();
    else play(story);
    label(story, index);
    updateProgressLoop();
  };

  stories.forEach((story, index) => {
    story.hit.addEventListener('click', () => onHit(index));
    story.card.querySelector('[data-review-close]')?.addEventListener('click', close);
    label(story, index);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
  });

  /* Play only while the row is on screen and the tab is visible ------------ */
  let resumeTimers: number[] = [];
  const syncPlayback = () => {
    resumeTimers.forEach(clearTimeout);
    resumeTimers = [];
    const run = onScreen && !document.hidden;
    stories.forEach((story, index) => {
      if (!run) story.video.pause();
      else if (!(index === active && paused)) {
        resumeTimers.push(window.setTimeout(() => play(story), index * RESUME_STAGGER));
      }
    });
    updateProgressLoop();
  };

  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    syncPlayback();
  }).observe(row);
  document.addEventListener('visibilitychange', syncPlayback);

  /* Progress of the open story: ticks only while it is open and on screen -- */
  let frame = 0;
  const tick = () => {
    frame = 0;
    if (active < 0 || !onScreen || document.hidden) return;
    const { video, bar } = stories[active];
    const progress = video.duration ? video.currentTime / video.duration : 0;
    bar?.style.setProperty('scale', `${Math.min(1, Math.max(0, progress))} 1`);
    frame = requestAnimationFrame(tick);
  };
  function updateProgressLoop() {
    if (!frame && active >= 0 && onScreen && !document.hidden) frame = requestAnimationFrame(tick);
  }

  /* Portrait recordings ---------------------------------------------------- */
  stories.forEach(({ card, video }) => {
    const mark = () => {
      const { videoWidth: width, videoHeight: height } = video;
      if (width && height) card.classList.toggle('is-portrait', height > width);
    };
    video.addEventListener('loadedmetadata', mark);
    if (video.readyState >= HTMLMediaElement.HAVE_METADATA) mark();
  });
}
