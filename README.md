# How to Scrape Rabota.md: Moldova Job Vacancies (Locuri de Muncă, Вакансии) with Company, Town, Salary in Lei, Euros or Dollars, Contract, Work Format and Full Text (Rabota.md API)

> **Run it now, no code: [rabota-md-jobs-scraper on the Apify Store](https://apify.com/bibian/rabota-md-jobs-scraper)** &nbsp;|&nbsp; $0.002 per job posting ($2.00 per 1,000) &nbsp;|&nbsp; no login, no browser, no proxy to set up

Rabota.md scraper: jobs in Moldova (locuri de muncă, вакансии) from rabota.md with the company, Chișinău or town, salary in lei, euros or dollars, contract type, work format and the full text, by keyword or URL, as JSON, CSV or Excel, with no login. [Rabota.md](https://www.rabota.md/) is a Moldovan job board: according to the Actor's documentation its public search listed about 6,400 postings on 11 December 2026, written in Romanian, Russian or both. The site shows its postings as pages of a search, not as a file you can download. This guide shows how to export them as a clean dataset instead of writing a scraper: one row per posting with the company and its Rabota.md page, the town, the salary as numbers with its currency, the contract type, the work format, the experience asked, the date of the last update, the link to the posting and its full text. It filters by keyword, town or region, one of 52 job categories, contract type, work place, minimum salary and update date, or reads any search address copied from the site. It uses a free-to-try Apify Actor, from the console or from code, with nothing to configure.

Searches this page answers: Rabota.md scraper, Rabota.md API, rabota.md scraper, Moldova jobs dataset, Moldovan job postings data, locuri de muncă Moldova, вакансии Молдова, how to scrape Rabota.md, jobs in Chișinău data, salaries in Moldova in lei, IT jobs in Moldova, remote jobs in Moldova, monitor new Moldovan jobs daily.

## What you get from the Rabota.md scraper

- **Filter like on the site, or paste a search.** Type keywords in Romanian, Russian or English (`contabil`, `водитель`, `developer`) and a town (`Chișinău`, `Bălți`, `Cahul`, `Orhei`), a region (`Nordul Moldovei`, `Centrul Moldovei`, `Sudul Moldovei`), `remote` for work from home or `abroad` for postings placed outside Moldova; pick job categories (the 52 of the site), a contract type, a work place, a minimum salary in lei and an update window; or paste the address of any search on rabota.md. Several keywords or towns in one run are read as one search each and merged without duplicates. With nothing typed in, the run reads the newest postings of the whole country.
- **Salary as numbers, in the currency the employer chose.** `salaryMin` and `salaryMax` come with `salaryCurrency` (`MDL`, `EUR` or `USD`), never converted; the text the site shows ("14 000 – 18 000 lei pe lună") stays in `salaryLabel`. Only about half of the postings state a pay.
- **Full text and details, on by default.** With **Include full descriptions** the Actor opens the page of each posting and adds the text, the contract type, the work format, the schedule, the experience, the education, the languages, the skills and the size of the employer. It costs one more page per posting, read two seconds after the previous one.
- **A daily watch that charges only for what is new.** Tick `onlyNew`, set `publishedWithin` and schedule the Actor: each run delivers, and bills, only the postings no earlier run of that search delivered.
- **No contact data.** Phone numbers (`+373`, `06x`, `07x`, landlines), Telegram and Viber handles, e-mail addresses and named contact persons are removed from the texts, the contact block of a posting is never read, and an employer named like a private person, or a private household's ad, is left out. Only job postings are collected: never CVs or candidates.

Export the dataset as JSON, CSV or Excel, or read it through the Apify API. A real sample (five of the ten postings of a live run on 17 December 2026, 06:42 UTC, the long texts shortened to 300 characters, no personal data) is in [`sample-output.json`](sample-output.json). It comes from the input of `examples/run.js`: accountant postings in Chișinău. The five were picked to show five different employers; the other five were checked the same way.

## Output fields

The unified job fields (the same names as the other job scrapers in this series, following schema.org `JobPosting`) come first; the Rabota.md fields come after them. Fields marked * need **Include full descriptions**.

| Field | What it is |
|---|---|
| `id`, `sourceId`, `source` | Stable identifier (`rabota.md:<number of the posting>`), the number on the site, and `rabota.md`; the same from one run to the next |
| `url`, `title` | The public page of the posting and its title as the employer published it (Romanian, Russian or both; some employers write the pay in the title) |
| `companyName`, `confidentialCompany`, `companyUrl` | The employer and its page on the site; `null` with `true` when the posting names none or when the employer is named like a private person |
| `locationLabel`, `city`, `country` | The place as the site shows it (`Chișinău, Botanica, str. Burebista 17`; `La distanță` for remote work, `Peste hotare` for abroad), the first town, and `MD` (`null` for a posting placed abroad: the site does not say which country) |
| `remote`* | `onsite`, `hybrid` or `remote` from the work format of the posting page; `unknown` when the page was not read (a filter on the work place marks the rows it returns even without it) |
| `employmentType`*, `employmentTypes`* | `full_time`, `part_time`, `temporary` (project or seasonal), `internship` or `unknown`: the first contract type the employer listed, and all of them |
| `salaryMin`, `salaryMax`, `salaryCurrency`, `salaryPeriod`*, `salaryLabel` | Numbers in `MDL`, `EUR` or `USD`, as written; `salaryPeriod` (`month`, `hour`...) is on the posting page; "from 20,000 lei" has only `salaryMin`; all empty when no pay is stated |
| `datePosted`, `dateUpdated` | The day the posting was last updated, `YYYY-MM-DD` in Moldova's time zone. The site shows no publication date, and employers renew their postings often: both fields carry the update date |
| `experienceLevel`*, `industry`*, `skills`* | The experience asked (`Cu experiență`, `Posibil fără experiență`, `De la 2 ani`), the industry of the employer when the site shows it, the tags the employer listed |
| `description`* | The text of the posting as plain text |
| `workFormat`*, `workSchedule`*, `education`*, `languages`*, `category`*, `additional`*, `companySize`* | The work format (`În locația angajatorului`), the schedule (`5 zile pe săptămână`), the education asked, the languages asked with their level, the category the page shows, extras, the size of the employer when shown |
| `isAbroad`, `searchUrl`, `scrapedAt` | Whether the posting is placed outside Moldova, the pasted address the posting came from, and the extraction time |
| `validThrough`, `region`, `postalCode` | Part of the common schema; Rabota.md does not publish them, so they stay empty |

Five real rows from the test run (accountant postings in Chișinău, full text on):

| Title | Employer | Place | Experience | Pay | Updated |
|---|---|---|---|---|---|
| Бухгалтер \| Contabil — 1 000 USD net | Skladovka.md | Chișinău, Botanica, str. Burebista 17 | Posibil fără experiență | 1,000 USD / month | 2026-12-17 |
| Contabil integrator 1C | RTI | Chișinău | De la 1 an | not stated | 2026-12-17 |
| Contabil bancă / Бухгалтер по банку | Cheton Grup | Chișinău, Botanica, șos. Muncești 121/1 | De la 2 ani | not stated | 2026-12-17 |
| Contabil(ă) / Accountant | Next Generation Accountancy | Chișinău, Сentru, str. Serghei Lazo 40 | De la 2 ani | 14,000-18,000 MDL / month | 2026-12-17 |
| Contabil(ă) sector producere / Бухгалтер производственного сектора | Oiltech | Chișinău, Botanica, str. Salcâmilor 5 | De la 3 ani | 14,000-15,000 MDL / month | 2026-12-17 |

The first row shows a title that carries the pay and two languages, as the employer wrote it; the same employer posted two more accountant jobs in the full test run, and only that one is in the sample.

## Use cases

- **Benchmark salaries in Moldova.** Amounts in lei, euros or dollars, with the period, next to the town, the category, the experience and the employer. Use **Minimum salary** to keep only the postings that state a pay in lei.
- **Watch who is hiring.** The employer, its page on the site, the town, the category and the update date of every posting, most recently updated first.
- **Feed a job alert or an aggregator.** A stable `id`, `datePosted` and the posting page (`url`) on every row, and `onlyNew` so each scheduled run only pays for fresh postings.
- **Follow remote work and jobs abroad.** `remote` says `remote`, `hybrid` or `onsite`; postings placed outside Moldova carry `isAbroad: true`.
- **Copy a search from the site.** Search on rabota.md (keyword, town, category, salary, contract, date), copy the address bar into **Search URLs** and get what the page lists, past the first screen.

## Input

| Field | What it does |
|---|---|
| `searchUrls` | Search pages of www.rabota.md, for example `https://www.rabota.md/ro/jobs-moldova-Manager/date-7d/attr-work-type.full-time`, `https://www.rabota.md/ro/jobs-chisinau/category-it/salary-15000` or `https://www.rabota.md/ro/jobs-chisinau-Montator` (the Russian `/ru/` pages and the lists by category work too). The Actor asks the site for the same page, page after page, so the site applies its own filters; any part of the address it does not know is named in the log and left out. |
| `keywords` | A job title or skill in Romanian, Russian or English: `contabil`, `водитель`, `developer`. Several keywords: separate them with a comma, one search is made for each. |
| `location` | A town (`Chișinău`, `Bălți`, `Cahul`, `Orhei`...), a region (`Nordul Moldovei`, `Centrul Moldovei`, `Sudul Moldovei`), `remote` or `abroad`. Several: separate them with a comma. Empty means all of Moldova. |
| `categories` | The 52 job categories of the site, by code: `it`, `accounting`, `sales`, `drivers`, `restaurants`, `building`, `medicine`, `abroad`, `remote`... A posting can sit in several. |
| `employmentTypes` | `full_time`, `part_time`, `temporary` (project or seasonal) or `internship`; one search per type, next to the other text fields. |
| `workMode` | `any`, `onsite` (at the employer's location), `hybrid` or `remote`. Applies to pasted addresses too. |
| `minSalary` | Keeps the postings whose monthly salary in lei reaches this amount (the top of the range, or the figure when there is one). Postings that state no figure, a pay in euros or dollars, or a pay per hour or per day are left out. 0 for no filter. Applies to pasted addresses too. |
| `noExperienceRequired` | Only the postings the employer marked "possible without experience". |
| `publishedWithin` | `any`, `1` (last 24 hours), `3`, `7`, `14` or `30` days, counted on the date of the last update. Applies to pasted addresses too. |
| `maxItems` | The run stops once this many postings are saved, all searches together (default 50, at most 20,000). One search reads at most 760 postings (19 pages of 40); a run asking for more is cut by job category automatically. |
| `onlyNew` | For scheduled runs: skip postings an earlier run of this same search already delivered. The memory is a key-value store in your own Apify account. |
| `includeDescriptions` | On by default: open the page of each posting for the text and the details marked * above. Off, the run is much faster and still gives the title, employer, town, salary and the update date. |

The fields make a search of their own when you fill them in next to a pasted address; they do not narrow it (the work place, the minimum salary, experience and the update window do, whatever the search).

Ready-to-copy inputs. All three were run on the Apify cloud on 17 December 2026 (06:41 to 06:43 UTC, with `maxItems` at 10, 1 GB of memory); the first is the input of `examples/run.js` and `examples/run.py`.

Accountants in Chișinău, with the full text. The Node test returned 10 postings in 23 seconds and the Python test, started 43 seconds later, the same 10 in 23 seconds, each at $0.0225 at the free-plan price (one start event and 10 postings). The 10 postings came from 5 employers (Skladovka.md and Cheton Grup three each, Next Generation Accountancy two), all in Chișinău, all `full_time` and `onsite`, all updated on 17 December; six stated a pay (three in dollars, three in lei), and every row had its text (1,700 to 13,800 characters) and the experience asked. Eight of the ten titles are written in two languages, three of them with the pay. The Actor peaked at 82 MB of memory.

```json
{
  "keywords": "contabil",
  "location": "Chișinău",
  "maxItems": 100
}
```

A daily alert for IT postings that pay at least 25,000 lei, charged only for what is new, without the texts. The test asked for 10 and the search held 9 postings, returned in 4 seconds ($0.0205: one start event and 9 postings). All 9 stated a pay in lei with a top of at least 25,000 (one reads "from 30,000"), updated between 15 and 17 December. Without the texts, `employmentType` and `remote` are `unknown` and `salaryPeriod` is empty on every row, as the Actor's documentation says.

```json
{
  "categories": ["it"],
  "minSalary": 25000,
  "publishedWithin": "3",
  "onlyNew": true,
  "includeDescriptions": false
}
```

A wider export from two searches pasted from the site (the IT category with a salary of at least 15,000, and the "Manager" search of the last 7 days restricted to full-time jobs), without the texts. The test returned 10 postings in 5 seconds ($0.0225), five from each address: five IT postings from two employers, five manager postings from one employer. All 10 stated a pay (five in euros, three in lei, two in dollars: the currencies are never converted). The five rows of the second address were `full_time`, the others `unknown`, because the contract type is only known from the text or from the filter of the address.

```json
{
  "searchUrls": [
    "https://www.rabota.md/ro/jobs-chisinau/category-it/salary-15000",
    "https://www.rabota.md/ro/jobs-moldova-Manager/date-7d/attr-work-type.full-time"
  ],
  "includeDescriptions": false,
  "maxItems": 500
}
```

## Three ways to use it

### 1. Apify console, no code

1. Open [the Actor page](https://apify.com/bibian/rabota-md-jobs-scraper) and click **Try for free** (a free Apify account is enough). The form is already filled with the whole-country search (`https://www.rabota.md/ro/jobs-moldova`), 40 postings and the full text on.
2. Add keywords, a town, categories, a contract type or a minimum salary, or paste a Rabota.md search address, then click **Start**.
3. When the run finishes, open the **Output** tab, then **Export** as CSV, Excel or JSON.
4. For a daily watch, open **Schedules**, create a daily schedule for the Actor, and tick **Only new results** with **Updated within** set in the input.

### 2. Apify API with JavaScript

Nothing to install: Node 18 or later has `fetch`.

```bash
export APIFY_TOKEN="your token from Apify console, Settings, Integrations"
node examples/run.js
```

```js
// Minimal example: run the rabota-md-jobs-scraper Actor on the Apify API and print five job postings.
// Usage: APIFY_TOKEN=... node run.js   (Node 18 or later, no dependency: it uses the built-in fetch)
const token = process.env.APIFY_TOKEN;
if (!token) {
    console.error('Set the APIFY_TOKEN environment variable first.');
    process.exit(1);
}

const API = 'https://api.apify.com/v2';
const ACTOR = 'bibian~rabota-md-jobs-scraper'; // the API writes owner~name
const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };

// Accountant postings (contabil) in Chișinău, with the full text read on the page of each posting (contract type, work format, experience, languages). Ten postings keep this test short and cheap: raise maxItems for a real export.
const input = {
    keywords: 'contabil',
    location: 'Chișinău',
    maxItems: 10,
};

async function api(path, options = {}) {
    const response = await fetch(`${API}${path}`, { headers, ...options });
    if (!response.ok) {
        throw new Error(`Apify API answered ${response.status} for ${path}: ${(await response.text()).slice(0, 200)}`);
    }
    return response.json();
}

// The pay as the employer states it, in lei (MDL), euros or dollars, never converted. "From X" has no salaryMax; about half of the postings state nothing.
function pay(job) {
    const { salaryMin: low, salaryMax: high } = job;
    if (low == null && high == null) {
        return 'pay not stated';
    }
    const amount = low == null ? `up to ${high}` : high == null ? `from ${low}` : high === low ? `${low}` : `${low}-${high}`;
    return `${amount} ${job.salaryCurrency ?? ''}/${job.salaryPeriod ?? 'period not stated'}`.trim();
}

async function main() {
    // 1024 MB is plenty: the Actor opens no browser. Each GB of run memory is one start event.
    let { data: run } = await api(`/acts/${ACTOR}/runs?memory=1024`, { method: 'POST', body: JSON.stringify(input) });
    console.log(`Run ${run.id} started`);

    // The API holds each of these requests for up to 60 seconds while the run is going.
    const finished = ['SUCCEEDED', 'FAILED', 'ABORTED', 'TIMED-OUT'];
    while (!finished.includes(run.status)) {
        ({ data: run } = await api(`/actor-runs/${run.id}?waitForFinish=60`));
    }
    if (run.status !== 'SUCCEEDED') {
        throw new Error(`Run ${run.id} ended with status ${run.status}`);
    }

    const jobs = await api(`/datasets/${run.defaultDatasetId}/items?clean=true&limit=5`);
    console.log(`${jobs.length} postings`);
    for (const job of jobs) {
        // companyName is null when the posting names no employer or when it is named like a private person. The site shows no publication date: datePosted is the day of the last update.
        console.log(`${job.title} | ${job.companyName ?? 'employer hidden'} | ${job.locationLabel ?? 'place not stated'} | ${job.employmentType} | ${job.remote} | ${pay(job)} | updated ${job.datePosted ?? 'date not stated'}`);
    }
}

main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});
```

The same file is [`examples/run.js`](examples/run.js). If you prefer a client library, the official `apify-client` package does the start and the wait in one call.

### 3. Apify API with Python

```bash
pip install requests
export APIFY_TOKEN="your token from Apify console, Settings, Integrations"
python examples/run.py
```

```python
"""Minimal example: run the rabota-md-jobs-scraper Actor on the Apify API and print five job postings.

Usage: APIFY_TOKEN=... python run.py   (pip install requests)
"""
import os
import sys

import requests

token = os.environ.get("APIFY_TOKEN")
if not token:
    sys.exit("Set the APIFY_TOKEN environment variable first.")

API = "https://api.apify.com/v2"
ACTOR = "bibian~rabota-md-jobs-scraper"  # the API writes owner~name
HEADERS = {"Authorization": f"Bearer {token}"}

# Titles and employers carry Romanian and Russian letters (ș, ă, Cyrillic) that the Windows console code page may not print: write UTF-8.
sys.stdout.reconfigure(encoding="utf-8")

# Accountant postings (contabil) in Chișinău, with the full text read on the page of each posting (contract type, work format, experience, languages). Ten postings keep this test short and cheap: raise maxItems for a real export.
run_input = {
    "keywords": "contabil",
    "location": "Chișinău",
    "maxItems": 10,
}


def api(path, **kwargs):
    response = requests.request(headers=HEADERS, url=f"{API}{path}", timeout=90, **kwargs)
    response.raise_for_status()
    return response.json()


def pay(job):
    """The pay as the employer states it, in lei (MDL), euros or dollars, never converted. "From X" has no salaryMax; about half of the postings state nothing."""
    low, high = job.get("salaryMin"), job.get("salaryMax")
    if low is None and high is None:
        return "pay not stated"
    amount = f"up to {high}" if low is None else (f"from {low}" if high is None else (f"{low}" if high == low else f"{low}-{high}"))
    return f"{amount} {job.get('salaryCurrency') or ''}/{job.get('salaryPeriod') or 'period not stated'}".strip()


# 1024 MB is plenty: the Actor opens no browser. Each GB of run memory is one start event.
run = api(f"/acts/{ACTOR}/runs?memory=1024", method="POST", json=run_input)["data"]
print(f"Run {run['id']} started")

# The API holds each of these requests for up to 60 seconds while the run is going.
while run["status"] not in ("SUCCEEDED", "FAILED", "ABORTED", "TIMED-OUT"):
    run = api(f"/actor-runs/{run['id']}?waitForFinish=60", method="GET")["data"]
if run["status"] != "SUCCEEDED":
    sys.exit(f"Run {run['id']} ended with status {run['status']}")

jobs = api(f"/datasets/{run['defaultDatasetId']}/items?clean=true&limit=5", method="GET")
print(f"{len(jobs)} postings")
for job in jobs:
    # companyName is None when the posting names no employer or when it is named like a private person. The site shows no publication date: datePosted is the day of the last update.
    print(f"{job['title']} | {job.get('companyName') or 'employer hidden'} | {job.get('locationLabel') or 'place not stated'} | {job.get('employmentType')} | {job.get('remote')} | {pay(job)} | updated {job.get('datePosted') or 'date not stated'}")
```

The same file is [`examples/run.py`](examples/run.py). Never put your token in the code: read it from the `APIFY_TOKEN` environment variable as above. On Windows, the file switches the console output to UTF-8, because titles and employer names carry Romanian and Russian letters that the default code page may not print.

Both files ran for real on 17 December 2026. After those runs the `pay()` helper was extended to also print an "up to X" pay (no such row was seen in the tests); the final files were replayed offline on the dataset of the real run and print the same lines.

## Pricing

Pay per result: **$0.002 per job posting** ($2.00 per 1,000 postings), plus a start fee of $0.0025 per GB of run memory, with no monthly subscription. These are the free-plan prices; the higher paid Apify plans get lower ones (the price list the API returned goes down to $0.0016 per posting, $1.60 per 1,000, and $0.002 per GB; the Store page shows the one for your plan). Platform usage is part of that price. A run that saves 100 postings costs about $0.20 plus the start fee. The Actor's default memory is 4 GB, which counts four start events ($0.01) when you start it from the console without changing it; the API examples above ask for 1 GB, one start event, and the test runs peaked at 82 MB, because the Actor opens no browser. Apify's free plan includes monthly credits, enough to try it. Prices are those the Apify API returned when this guide was written (17 December 2026); the [Store page](https://apify.com/bibian/rabota-md-jobs-scraper) is the reference.

## Limits and honest notes

- **Speed is set by the site's rules.** The site's `robots.txt` asks for one request every 2 seconds, so the list alone gives 40 postings per 2 seconds, and the full text costs one more page per posting: the Actor's documentation measured 83 seconds for 40 postings with the text, and the test above 23 seconds for 10. A search of several hundred postings with the text takes minutes; turn **Include full descriptions** off, or lower `maxItems`, for a faster run.
- **About half of the postings state a pay.** The Actor's documentation counts 3,240 of 6,391 on 11 December 2026. The other rows have empty salary fields; the Actor never invents a number. In the first test input 6 of the 10 stated one.
- **Mixed currencies, never converted.** Pays come in lei, euros or dollars as written, and `minSalary` compares monthly figures in lei only.
- **`datePosted` is the update date.** The site shows only the date of the last update, and employers renew their postings every few days (the Actor's documentation counts 3,755 of 6,391 updated in the last 24 hours on 11 December 2026; all 10 rows of the first test were). Treat the date as "last seen alive": use `id` and `onlyNew` to tell new postings from renewed ones.
- **At most 760 postings per search.** The site answers only the first 19 pages of a search and challenges the 20th. The Actor never asks for it: a bigger run is cut by job category and merged without duplicates, so a very large run takes a long time.
- **Texts are not translated.** Romanian, Russian or both, as each employer wrote them, sometimes with the pay in the title. A pasted `/ru/` address is read in its Romanian version.
- **Employers and households.** An employer named like a private person is left out (`companyName: null`, `confidentialCompany: true`) and its name is removed from the title and the text; a posting for a household job (nanny, home cleaner, carer) with no employer named is not returned.
- **Contacts.** Phone numbers, contact people and handles that an employer writes in a text are removed on a best-effort basis; where a "how to apply" line held a contact, the text carries a `[removed]` marker (seen in the first test row). The five rows of the sample were checked by hand and by pattern, and hold none.
- **How the site is read.** The Actor's documentation says the site sits behind an anti-robot service: the Actor reads it with plain requests and, if the site ever refuses them, switches by itself to a Moldovan residential address that Apify provides, which is part of the price. It reads only pages `robots.txt` allows, and never the CV, account or ajax pages.
- This is an unofficial tool, not affiliated with Rabota.md. Check the site's terms and the laws that apply to your use of the data.

## FAQ

**Do I need an account, cookies or a proxy?**
No. The Actor reads publicly visible postings, with no login.

**Can I scrape a single search I made on the site?**
Yes: paste the address of the results page (`https://www.rabota.md/ro/jobs-...`) into `searchUrls`. The Actor reads page after page, up to the 19 pages the site serves for one search.

**Why do many rows have no salary?**
About half of the postings state no pay. Use `minSalary` to keep only the ones that state it in lei.

**Why is `salaryPeriod` empty, or `remote` and `employmentType` `unknown`?**
The period, the work format and the contract type are on the page of the posting, which is read only with **Include full descriptions**. A search made with the work place or contract type filter marks every row it returns even without it.

**Why is `country` empty on some rows?**
Those postings are placed outside Moldova (`isAbroad: true`, `locationLabel: "Peste hotare"`): the site does not say in which country, and the Actor does not guess.

**How do I get only new postings every day?**
Set `publishedWithin` to a short window, tick `onlyNew` and schedule the Actor daily. Each run delivers, and charges, only what no earlier run of the same search already delivered.

**Can I contact the employer through the data?**
No recruiter name, e-mail address or phone number is collected. Open the posting `url` to apply.

**Does it return candidates or CVs?**
Never. Only the public job postings are read.

**Which formats can I export?**
JSON, CSV, Excel, XML, HTML table or RSS, from the dataset page or through the API, or integrations such as Google Sheets, webhooks and Zapier.

## Related Actors

- [SuperJob Scraper: Russia Jobs, No Login](https://apify.com/bibian/superjob-jobs-scraper): job postings from superjob.ru, Russia (вакансии), with employer, city and region, salary in rubles, work format, experience, skills, benefits, dates and full Russian text.
- [Work.ua Scraper: Ukraine Jobs + Salaries](https://apify.com/bibian/work-ua-jobs-scraper): job vacancies (вакансії, робота) from work.ua, the Ukrainian job board, with employer, town, salary in hryvnias, working time, work format, experience and full text.
- [BestJobs.eu Scraper · Romania Jobs & Salaries](https://apify.com/bibian/bestjobs-jobs-scraper): job postings from Romania's job board with company, city and county, salary range in EUR when published, contract, remote or hybrid, experience level and apply link.

## Feedback

Need another site, filter or field? Open an issue in the Issues tab of the Actor on Apify and say what you need: requests are read, and the most asked ones are built next.
