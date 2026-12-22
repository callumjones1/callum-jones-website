# To do

A running list across both computers. Tick items off with the date (`- [x] ... (YYYY-MM-DD)`) and move them to Done.

## When something is published

- [ ] *Digital Masculinities* (Oxford University Press), chapter "Andrew Tate and the Discursive Politics of Masculinity on Reddit": add the book cover, link, year and publication date
- [ ] *Handbook of Network Criminology* (Edward Elgar), chapter "Disrupting organised criminal groups using Social Network Analysis": add the book cover, link, year and publication date, then add it to the NIDG project outputs
- [ ] Preprints that become journal articles: replace the preprint entry, and update its link in `data/nidg.json` if it is a NIDG output

How: covers go in `public/images/covers/` and `data/covers.json`; entries are in `data/publications.json`. See the README.

## Content

- [ ] PhD page (`/projects/phd`): add more detail (Callum to supply)
- [ ] NIDG and OMCG pages: ask David Bright and Chad Whelan to check the wording
- [ ] *Youth* journal: replace the wide logo with a proper cover, if there is one

## Features

- [ ] Research themes (work streams): group papers by topic, so each theme collects its own papers. Themes so far: manosphere, far right, outlaw motorcycle gangs, organised crime networks, and others to be decided
  - Likely approach: add a `themes` tag to each entry in `data/publications.json`, then build a page per theme from the tags. A paper can sit in more than one theme
  - To decide: the final list of themes, a short description of each, and where they go in the menu
  - The automatic publication updates will add papers without a theme, so new papers need tagging

## Set-up checks

- [ ] PostHog: confirm visits show an IP address and city. If not, turn on IP data capture in Settings > Project > General
- [ ] Opt out of analytics at callumdjones.com/privacy in each browser Callum uses
- [ ] Cloudflare: switch `www` to Proxied, to match the other records (optional)

## By date

- [ ] Early March 2027: check that GitHub's HTTPS certificate has renewed (expires 22 March 2027). If not, set the five Cloudflare records to DNS only until it does
- [ ] End of June 2027: NIDG and OMCG both finish. Move them to Past Projects, unless extended
- [ ] 4 October 2027: thesis embargo ends. Update the PhD page
- [ ] December 2028: NIPG finishes

## Done

- [x] NIPG page: add the date to the ethics approval entry (2026-12-23)
- [x] Academy of the Social Sciences in Australia: add a logo to the resume (2026-12-23)
