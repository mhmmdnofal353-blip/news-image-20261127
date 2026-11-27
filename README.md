# The World Today — 27 November 2026

[![Bounty](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)
[![Rank](https://make.fun/badge/news-image-20261127/mhmmdnofal353-blip/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard)
[![Reward](https://make.fun/badge/news-image-20261127/mhmmdnofal353-blip/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127)

A one-picture newspaper front page for Friday, 27 November 2026, drawn entirely with code. The bounty page is https://make.fun/bounty/news-image-20261127.

## The day's stories

### Lead — Drones kill two Italians in Kuwait as Gulf tensions flare

Drone attacks on Kuwait killed two Italian nationals who were working as defence technicians at a military site. Several countries condemned the attacks; Saudi Arabia and Syria blamed Iran, while Iran denied launching the drones and Foreign Minister Abbas Araghchi called the incident suspicious. President Trump said US victory in its war on Iran is at hand and that he is giving Tehran a chance to negotiate. Oil climbed toward $100 a barrel.

### Ukraine — Kyiv braces for another mass strike

President Zelenskyy warned that Russia is preparing a new mass strike in the coming days, after overnight ballistic missile strikes on Kyiv wounded seven people. Russia launched 155 drones overnight, including 83 jet-powered Shaheds; air defences downed 110, strikes hit 27 locations, and one man was killed in Zaporizhzhia. Estonia issued an air-threat warning and scrambled NATO jets. Trump said he had pressed Putin, whom he met in China last week, to pull back military aggression in Europe.

### United States — Storms darken coasts, delay parade

Thanksgiving storms across both US coasts left nearly a million homes and businesses without power, with more than 800,000 customers affected. Macy's 100th Thanksgiving Day Parade in New York was postponed, more than 2,000 flights were delayed and over 400 were cancelled. States of emergency were declared in New Jersey and parts of New York, and record California tides forced evacuations.

### New Zealand — Coalition falls one seat short

The final election count left the National-led coalition with 65 of 130 seats, one short of a majority after special votes cost it two seats. The centrist Opportunity Party, new to parliament with seven seats, is the decider, so Prime Minister Christopher Luxon must negotiate to stay in power. Labour won the popular vote but does not have the seats to govern.

### Also today

- EU leaders ended their summit without a 2028–2034 budget deal, leaving a €45bn Ukraine loan undecided until December.
- Spain's Pablo Hernández de Cos was chosen as the next ECB president.
- Congo's Ebola outbreak passed 12,000 cases, reaching 12,021 cases and 5,904 deaths.
- In Niger, 13 National Guard soldiers were killed in an attack at Sanam near the Mali border.
- Turkey's President Erdogan formally approved a Mecca joint defence pact with Pakistan and Saudi Arabia.
- The death toll from a Karachi building collapse rose to seven, with 14 people missing.

## How it was made

The front page is composed programmatically with Python and Pillow using fixed coordinates and DejaVu Serif/Sans fonts, so the layout is deterministic. The artwork is a 1024×1024 JPEG saved as `entry.png` and kept under 1 MiB. `main.ts` checks the image bytes before copying them: it verifies a complete JPEG or PNG signature, enforces the 1 MiB cap, parses the dimensions to confirm they are no larger than 1024×1024, writes the output, then re-reads it and confirms it is byte-identical to the source.

## Run

Requires Node 22.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/entry.png`.

## Licence

MIT — see `LICENSE`.
