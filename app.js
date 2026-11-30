const venues = [
  { title: "Courtyard", detail: "Open, spacious and easy for visitors to find." },
  { title: "Studio", detail: "Familiar, inexpensive and indoors." },
  { title: "Main Hall", detail: "An indoor venue with a setup fee." },
];

const moves = [
  {
    title: "Announce my preference",
    detail: "Give the team a clear direction immediately.",
    reply: "“Okay,” says Kareem. Nour closes her notebook before sharing the attendance figures.",
    profile: "The Fast Mover",
    strength: "You give the team direction when time is short.",
    next: "Before naming your choice, give everyone 30 seconds to write down one fact that could rule it out.",
  },
  {
    title: "Take a quick vote",
    detail: "Give everyone a say and go with the majority.",
    reply: "“Are we voting before we look at the numbers?” Nour asks. The first hands are already up.",
    profile: "The Consensus Builder",
    strength: "You give the team a clear way to take part in the decision.",
    next: "Ask for one reason per person before counting hands. A vote can hide differences in what people know.",
  },
  {
    title: "Ask everyone for one fact",
    detail: "Hear each teammate before stating your preference.",
    reply: "“Can I go first?” Nour asks. She opens the latest registration figures and turns them toward the team.",
    profile: "The Evidence Seeker",
    strength: "You make room for facts that a quick vote might miss.",
    next: "Set a time to decide. Once the facts are on the table, say which criteria settle the choice.",
  },
];

const clues = [
  { speaker: "Nour", role: "Attendance", fact: "120 people registered. The Studio only seats 45. The Main Hall seats 150." },
  { speaker: "Mina", role: "Logistics", fact: "Rain is forecast during the event. The Courtyard has no covered space." },
  { speaker: "Salma", role: "Budget and access", fact: "The Main Hall is within budget, including the setup fee, and has a step-free entrance." },
];

const reasons = [
  { title: "It meets the requirements", detail: "Capacity, weather, budget and access all matter." },
  { title: "Most of the team prefers it", detail: "The group can move ahead with a shared choice." },
  { title: "It keeps costs low", detail: "Protect the budget before weighing the other factors." },
];

const feedback = [
  "Checking several requirements gives you a reason the team can verify. Apply those checks to your chosen venue.",
  "A show of hands measures support. Check the shortlisted venue against the facts before acting on the vote.",
  "Cost matters. Check whether the cheaper option can handle attendance and meet the other requirements.",
];

const outcomes = [
  "The Courtyard gives the event visibility, but its lack of shelter creates a weather risk.",
  "The Studio saves money, but its 45 seats cannot accommodate the 120 registrations.",
  "The Main Hall holds 150, stays dry, fits the budget and provides step-free entry.",
];

const criteria = ["Capacity", "Weather", "Cost", "Access"];
const venueChecks = [
  ["Unconfirmed", "No rain cover", "Unconfirmed", "Unconfirmed"],
  ["45 seats for 120 guests", "Indoors", "Low cost", "Unconfirmed"],
  ["150 seats for 120 guests", "Indoors", "Within budget", "Step-free entry"],
];

const room = document.getElementById("room");
const newSession = () => ({ step: 0, first: null, move: null, final: null, reason: null, read: new Set() });
let session = newSession();

function options(group, items) {
  const buttons = items.map(({ title, detail }, index) => {
    const pressed = session[group] === index;
    return '<button type="button" class="option" data-choice="' + group + '" data-index="' + index +
      '" aria-pressed="' + pressed + '"><strong>' + title + '</strong><small>' + detail + '</small></button>';
  });
  return '<div class="options">' + buttons.join("") + '</div>';
}

function primary(label, enabled = true) {
  return '<button type="button" class="button" data-next' + (enabled ? "" : " disabled") + '>' + label + '</button>';
}

function game(title, intro, left, right) {
  return '<div class="game"><div><div class="marker">Decision ' + session.step +
    ' of 4</div><h1 tabindex="-1">' + title + '</h1><p class="lead">' + intro + '</p>' + left +
    '</div><div class="game-panel"><div class="progress" aria-hidden="true"><span style="width:' + (session.step * 25) +
    '%"></span></div>' + right + '</div></div>';
}

function renderScene() {
  switch (session.step) {
    case 0:
      return '<div class="intro"><div><div class="marker">Interactive exhibition case</div>' +
        '<h1 tabindex="-1">The room has a favourite.</h1><p class="lead">Two teammates want to hold the exhibition in the Courtyard. ' +
        'As the team lead, you have one meeting to choose a venue. Some of the facts haven’t come up yet.</p>' +
        primary("Enter the room") + '<p class="note">About two minutes.</p></div>' +
        '<figure class="hero"><img src="./assets/leadership-hero.png" alt="Students around a table during a team discussion" ' +
        'width="1122" height="1402"><figcaption>Make a call, hear the team and decide what to do next.</figcaption></figure></div>';
    case 1:
      return game("Where would you start?", "Choose a tentative venue using what the team knows right now.", "",
        options("first", venues) + primary("Keep this as my first choice", session.first !== null));
    case 2:
      return game("A teammate is about to speak.", "Another member says the discussion is taking too long. How do you handle the room?",
        '<div class="record"><strong>Your first choice</strong>' + venues[session.first].title + '</div>',
        options("move", moves) + primary("See how the team responds", session.move !== null));
    case 3:
      return game("What the team knows", "Open each note to see the facts that didn’t come up at the start.",
        '<div class="record"><strong>What happened after your move</strong>' + moves[session.move].reply + '</div>',
        clues.map(({ speaker, role, fact }, index) => '<div class="clue"><button type="button" data-clue="' + index +
          '" aria-controls="clue-' + index + '" aria-expanded="false">' + speaker + '<span>' + role + '</span></button><p id="clue-' +
          index + '" hidden>' + fact + '</p></div>').join("") +
        '<p class="reveal-note" id="clue-count" aria-live="polite">0 of 3 notes read</p>' + primary("Make my final call", false));
    case 4:
      return game("Make the final call.", "Choose a venue and the reason you would give the team for going ahead.",
        '<div class="record"><strong>What your team found</strong>120 registrations, rain forecast, and an indoor hall within budget with step-free access.</div>',
        '<p class="field-title">Your venue</p>' + options("final", venues) + '<p class="field-title">Your reason</p>' +
        options("reason", reasons) + primary("Read my decision profile", session.final !== null && session.reason !== null));
    default:
      return renderProfile();
  }
}

function renderProfile() {
  const profile = moves[session.move];
  const changed = session.first !== session.final;
  const evidence = criteria.map((criterion, index) =>
    '<div><dt>' + criterion + '</dt><dd>' + venueChecks[session.final][index] + '</dd></div>'
  ).join("");
  return '<div class="result"><div><div class="marker">Your decision profile</div><h1 tabindex="-1">How you led the room</h1>' +
    '<div class="profile"><h2 class="profile-name">' + profile.profile + '</h2><p>' + profile.strength +
    '</p><p><strong>Try this next time.</strong> ' + profile.next + '</p></div><p class="note">Based on your choices in this case.</p></div>' +
    '<div><section class="result-card"><h2>' + (changed ? "You revised your first choice" : "You kept your first choice") +
    '</h2><div class="decisions"><div><small>First choice</small>' + venues[session.first].title +
    '</div><div><small>Final choice</small>' + venues[session.final].title + '</div></div><dl class="venue-checks">' +
    evidence + '</dl><p>' + outcomes[session.final] + '</p></section><section class="result-card">' +
    '<h2>How you defended it</h2><p><strong>' + reasons[session.reason].title + '.</strong> ' + feedback[session.reason] + '</p></section><section class="result-card"><h2>Where groupthink can enter</h2>' +
    '<p>Pressure to agree can keep evidence out of the discussion. Asking each person for a risk before the vote gives people a reason to speak up.</p></section>' +
    '<button type="button" class="button result-actions" data-restart>Try another approach</button></div></div>';
}

function render(moveFocus = false) {
  room.innerHTML = renderScene();
  if (moveFocus) {
    room.querySelector("h1").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

function recordChoice(button) {
  const group = button.dataset.choice;
  session[group] = Number(button.dataset.index);
  room.querySelectorAll('[data-choice="' + group + '"]').forEach(option => {
    option.setAttribute("aria-pressed", String(option === button));
  });
  const canContinue = session.step !== 4 || (session.final !== null && session.reason !== null);
  room.querySelector("[data-next]").disabled = !canContinue;
}

function revealClue(button) {
  const fact = document.getElementById(button.getAttribute("aria-controls"));
  button.setAttribute("aria-expanded", "true");
  fact.hidden = false;
  session.read.add(button.dataset.clue);
  room.querySelector("#clue-count").textContent = session.read.size + " of 3 notes read";
  room.querySelector("[data-next]").disabled = session.read.size !== clues.length;
}

room.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button || button.disabled) return;
  if ("choice" in button.dataset) recordChoice(button);
  if ("clue" in button.dataset) revealClue(button);
  if ("next" in button.dataset) {
    session.step += 1;
    render(true);
  }
  if ("restart" in button.dataset) {
    session = newSession();
    render(true);
  }
});

render();
