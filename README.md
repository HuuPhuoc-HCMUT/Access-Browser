# Access Browser

Access Browser is a small open-source desktop browser shell built with Electron, React, and Fluent UI. This is a new project, created independently from earlier browser prototypes.

The initial version provides a single browsing view, an address and search bar, back and forward navigation, and reload. It opens web pages locally on your computer. It is an early prototype, not a hardened replacement for a mainstream browser.

## Getting started

Install Node.js 22 or later and npm, then run:

```sh
npm ci
npm start
```

This builds the interface and opens the desktop app. To run the checks without opening a window:

```sh
npm test
npm run build
```

The initial page is Wikipedia; text entered in the address bar is searched using Google. Both services receive requests according to their own policies. HTTP and HTTPS URLs are supported. The initial version does not include an adult-content filter, extensions, tabs, a download manager, or a private browsing mode.

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). For security issues, see [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE). Dependencies have their own licenses.
