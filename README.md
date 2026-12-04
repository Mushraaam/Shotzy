# Shotzy

[![CI](https://github.com/Mushraaam/Shotzy/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Mushraaam/Shotzy/actions/workflows/ci.yml)
[![Version](https://img.shields.io/github/package-json/v/Mushraaam/Shotzy?color=blue)](https://github.com/Mushraaam/Shotzy/releases)
[![License](https://img.shields.io/github/license/Mushraaam/Shotzy?color=blue)](LICENSE)


A party dice game inspired by Yatzy, with six dice, three rolls per turn and 14 rounds of different combinations.

The idea is to complete each round without receiving a penalty. Getting a Shotzy gives a penalty to everyone else.

The game is currently being developed for local multiplayer on a shared device, with more rules and game modes planned for later.

Built with `TypeScript`, `React`, `CSS` and `Vite`.

## Getting started

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## Development

Run the tests:

```bash
npm run test
```

Run the tests in watch mode:

```bash
npm run test:watch
```

Check the code:

```bash
npm run lint
```

Build the project:

```bash
npm run build
```

Generate a test coverage report:

```bash
npm run test:coverage
```

The HTML coverage report is available in `coverage/index.html`

### Releases

Commits to `main` follow [Conventional Commits](https://www.conventionalcommits.org/).
[Release Please](https://github.com/googleapis/release-please) automatically
manages version numbers, changelogs and GitHub releases.


## Game rules

See [RULES.md](RULES.md).

## Project status

Currently under development.


## License

Copyright (c) 2026 Sander Ahlgren

Shotzy is licensed under the GNU General Public License v3.0 only.
See [LICENSE](LICENSE) for details.

