export const PLAY_TOUR_EVENT = 'it-roadmap:play-tour'

/** Restarts the welcome tour from any component (listened to by WelcomeTour). */
export function dispatchPlayTour() {
  document.dispatchEvent(new Event(PLAY_TOUR_EVENT))
}
