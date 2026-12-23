const planner = document.querySelector("#room-planner");
const output = document.querySelector("#plan-results");
const options = [
  { name: "Courtyard Room", capacity: 2, preference: "lower", link: "rooms.html#courtyard", summary: "Lower floor in the sample plan, with a courtyard outlook." },
  { name: "Window Room", capacity: 2, preference: "river", link: "rooms.html#window", summary: "Upper level in the sample plan, with a river-facing seat." },
  { name: "Long Room", capacity: 4, preference: "space", link: "rooms.html#long", summary: "A longer layout with a separate sitting area." },
];
if (planner && output) {
  planner.addEventListener("submit", (event) => {
    event.preventDefault();
    const guests = Number(planner.elements.guests.value);
    const preference = planner.elements.preference.value;
    const matches = options.filter((room) => room.capacity >= guests);
    matches.sort((a,b) => Number(b.preference === preference) - Number(a.preference === preference));
    const message = output.querySelector("p");
    const results = output.querySelector("ul");
    results.replaceChildren();
    const exact = matches.some((room) => room.preference === preference);
    message.textContent = (preference !== "none" && !exact ? "No sample room matches both the party size and that preference. " : "") +
      "Showing " + matches.length + (matches.length === 1 ? " room" : " rooms") + " for " + guests + (guests === 1 ? " guest." : " guests.");
    matches.forEach((room) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = room.link;
      link.textContent = room.name;
      item.append(link, ": " + room.summary);
      results.append(item);
    });
  });
  planner.addEventListener("change", () => {
    output.querySelector("p").textContent = "Compare again to update your results.";
    output.querySelector("ul").replaceChildren();
  });
}
