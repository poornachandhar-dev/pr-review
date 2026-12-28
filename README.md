# PR Review Bot

An AI bot that reviews GitHub pull requests and posts its feedback as a comment on the PR.

## Features

- Fetches pull request details and changed files
- Reviews the changes using an AI agent
- Posts the review, critical fixes and suggestions as a comment
- Runs as a background job with automatic retries

## Tech Stack

- Node.js and Express
- Inngest (background jobs)
- OpenAI Agents SDK
- Octokit (GitHub API)
- Zod (response schema)

## How It Works

```
Event → Inngest → Fetch PR → Fetch changes → AI review → Comment on PR
```

## Project Structure

```
├── agents/
│   └── github-pr-review-agent.js   # AI reviewer and response schema
├── inngest/
│   ├── client.js                   # Inngest client
│   └── functions/
│       ├── github-review.js        # Review workflow
│       └── index.js                # Function list
├── lib/
│   └── github.js                   # GitHub client
├── index.js                        # Express server
└── package.json
```

## Getting Started

### Prerequisites

- A recent Node.js LTS version
- A GitHub personal access token with access to the repository (to read pull requests and write comments)
- An OpenAI API key

### Installation

```bash
git clone https://github.com/poornachandhar-dev/pr-review.git
cd pr-review
npm install
```

### Environment Variables

Create a `.env` file in the root folder:

```
GITHUB_PAT=your_github_token
OPENAI_API_KEY=your_openai_api_key
INNGEST_DEV=1
```

### Run

Start the app:

```bash
node index.js
```

In a second terminal, start the Inngest dev server:

```bash
npx inngest-cli@latest dev -u http://localhost:3000/api/inngest
```

## Usage

Open the Inngest dashboard at `http://localhost:8288` and send this event, using an open pull request:

```json
{
  "name": "github/pullrequest.review",
  "data": {
    "owner": "your-username",
    "repo": "your-repo",
    "pull_number": 1
  }
}
```

The bot will post its review on that pull request.

## Roadmap

- [ ] GitHub webhook to review pull requests automatically
- [ ] Better error handling
- [ ] Limits for large pull requests
