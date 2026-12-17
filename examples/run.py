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
