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
