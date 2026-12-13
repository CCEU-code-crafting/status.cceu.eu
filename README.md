# status.cceu.eu

The public status page of the CCEU Minecraft network, built with [issue-status](https://github.com/tadhglewis/issue-status)
and hosted on GitHub Pages at [status.cceu.eu](https://status.cceu.eu). It runs outside our own servers, so it stays
up when the network is down.

The page has no data of its own: the components and incidents are the issues of this repository. The page reads them
in the visitor's browser through the GitHub API, so a change shows up without a new build (browsers cache the answer
for 10 minutes because of GitHub's rate limit for anonymous requests).

## Components

One open issue per component; its status is a label. Keep these issues open.

| Issue title                 | What it covers                                              |
| --------------------------- | ----------------------------------------------------------- |
| `Network`                   | Joining `cceu.eu` (the proxy)                               |
| `Lobby`                     | The lobby servers                                           |
| `CityBuild`                 | CityBuild as a whole                                        |
| `CityBuild > City`          | The city servers                                            |
| `CityBuild > Plots`         | The plot servers                                            |
| `CityBuild > Resource zone` | The resource zone servers                                   |
| `Resource pack`             | Download of the resource pack every player needs to join    |
| `Website`                   | [cceu.eu](https://cceu.eu): pages, docs, profiles and login |

Labels on a component: `issue status`, `component` and exactly one status:

| Label                  | Meaning                                          |
| ---------------------- | ------------------------------------------------ |
| `operational`          | Works                                            |
| `degraded performance` | Works, but slow or with lag                      |
| `partial outage`       | Part of it is down (e.g. one of several servers) |
| `major outage`         | Down for everyone                                |

The page sorts components by title. A title `Parent > Child` puts the component below `Parent`, which must exist.

## Incidents and maintenance

1. Open an issue with the template **Incident** or **Scheduled maintenance** and write what players notice.
2. Add the label `issue status`: only then does the issue appear on the page. (Templates do not add it, because
   anyone can open an issue in this public repository; only the team can set labels.)
3. Set the status label of the affected components.
4. Post updates by editing the issue body, newest at the top with the time in CET.
5. When it is over: set the components back to `operational` and close the issue. Closed incidents stay on the page
   as history for 14 days (`historyDays`).

Write in English: the page is the same for all players.

## Development

```bash
npm ci
npm run dev       # local server with live data from this repository
npm run build     # static page in dist/
```

The look (colours, logo, favicon) follows the CCEU website; logo and favicon come from `branding/` and
`website/public/` in CCEU-Minecraft-Network. Settings are in `issue-status.config.ts` and `theme.css`.

## Deployment

`.github/workflows/pages.yml` builds the page on every push to `main` and publishes it on GitHub Pages (Settings →
Pages → Source: GitHub Actions). Pull requests are only built. The custom domain comes from `public/CNAME`; DNS:
`status.cceu.eu` CNAME `cceu-code-crafting.github.io`, then turn on "Enforce HTTPS" in the Pages settings.

Ticket: MCN-176 in YouTrack.
