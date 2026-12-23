# GitHub Trending CLI

Fetch trending GitHub repositories created within a selected time range, sorted by stars.

## Usage

```bash
node main.js --duration week --limit 10
node main.js --duration month --limit 20
```

Durations: `day`, `week`, `month`, `year`. Default duration is `week`; default limit is `10`.
