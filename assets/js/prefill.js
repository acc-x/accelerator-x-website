/* Starts the contact message for someone who arrived from a "Talk to us about this" link
   (/contact/?about=<key>). Only the sentences below can ever appear: the address is matched
   against this list, never copied into the page. Keys match SystemPicker and What we build. */
(() => {
  const STARTERS = new Map([
    ['account-briefs', 'I would like to talk about preparing for sales calls.'],
    ['proposals', 'I would like to talk about how long proposals take.'],
    ['outreach', 'I would like to talk about good leads going quiet.'],
    ['sales-decks', 'I would like to talk about building sales decks.'],
    ['weekly-numbers', 'I would like to talk about how we pull together the weekly numbers.'],
    ['call-preparation', 'I would like to talk about preparing for meetings.'],
    ['meeting-follow-up', 'I would like to talk about what happens after meetings.'],
    ['your-job', 'The job that hurts for us is: '],
  ]);
  const field = document.getElementById('apply-problem');
  const starter = STARTERS.get(new URLSearchParams(window.location.search).get('about'));
  if (field && starter && !field.value) field.value = starter;
})();
