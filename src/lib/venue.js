import { wedding } from "../config.js";

// Where an event happens: a named venue from config, or its free-text `place`.
export function placeOf(event) {
  return wedding.venues[event.venue] || { name: event.place, address: "", mapQuery: `${event.place}, ${wedding.city}` };
}
