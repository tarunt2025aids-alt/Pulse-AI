# Pulse AI — PulseWorks AI Workspace

A React workspace with Tasks, Analytics, and Settings pages. Task examples are
loaded from the public, read-only JSONPlaceholder API over HTTPS.

## Run locally

```sh
npm install
npm run dev
```

The task list needs an internet connection. If the API is unavailable, the
workspace shows an error state and provides a retry action. API responses are
validated before use, requests are cancellable, and task text is rendered as
plain React text.

## Checks

```sh
npm run lint
npm run build
```
