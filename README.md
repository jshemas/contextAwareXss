# contextAwareXss

TypeScript context-aware filters for safely inserting untrusted values into HTML, URI, and CSS output.

This package is built for Node.js applications and supports both CommonJS and ES module imports.

## Requirements

- Node.js 18 or newer

## Installation

```sh
npm install --save-dev context-aware-xss
```

## Usage

### CommonJS

```js
const xss = require("context-aware-xss");

const escapedHtml = xss.inHTMLData(userInput);
const escapedAttribute = xss.inDoubleQuotedAttr(userInput);
const escapedUri = xss.uriInDoubleQuotedAttr(userInput);
const escapedCss = xss.inCSSQuotedDouble(userInput);
```

### ES modules

```js
import {
  inHTMLData,
  inDoubleQuotedAttr,
  uriInDoubleQuotedAttr,
  inCSSQuotedDouble,
} from "context-aware-xss";

const escapedHtml = inHTMLData(userInput);
const escapedAttribute = inDoubleQuotedAttr(userInput);
const escapedUri = uriInDoubleQuotedAttr(userInput);
const escapedCss = inCSSQuotedDouble(userInput);
```

The result must be placed in the matching output context. Do not apply a filter intended for one context to another context.

### Express

Install Express and render each untrusted value with the filter for its HTML context:

```sh
npm install express
```

```js
import express from "express";
import {
  inHTMLData,
  inDoubleQuotedAttr,
  uriInDoubleQuotedAttr,
} from "context-aware-xss";

const app = express();

app.get("/profile", (request, response) => {
  const name = inHTMLData(request.query.name);
  const label = inDoubleQuotedAttr(request.query.label);
  const href = uriInDoubleQuotedAttr(request.query.url);

  response.send(`
    <main>
      <h1>${name}</h1>
      <a href="${href}">${label}</a>
    </main>
  `);
});

app.listen(3000);
```

### Browser

When using a bundler, import the package and set the result inside the matching DOM context:

```js
import {
  inHTMLData,
  inDoubleQuotedAttr,
  uriInDoubleQuotedAttr,
} from "context-aware-xss";

const name = new URLSearchParams(location.search).get("name") ?? "";

const heading = document.querySelector("#name");
heading.textContent = inHTMLData(name);

const link = document.querySelector("#profile-link");
link.setAttribute("title", inDoubleQuotedAttr(name));
link.setAttribute("href", uriInDoubleQuotedAttr(name));
```

For direct browser module usage, serve the project's `dist/esm` directory and import the built entry point:

```html
<script type="module">
  import { inHTMLData } from "/dist/esm/index.js";

  const name = new URLSearchParams(location.search).get("name") ?? "";
  document.querySelector("#name").textContent = inHTMLData(name);
</script>
```

In browser applications, prefer setting text with `textContent` or `innerText`. HTML filters are intended for server-like string insertion; DOM APIs that do not parse HTML as markup are the safest way to render user-controlled text.

## HTML filters

| Export | Context |
| --- | --- |
| `inHTMLData` | HTML text/data |
| `inHTMLComment` | HTML comments |
| `inSingleQuotedAttr` | Single-quoted attribute values |
| `inDoubleQuotedAttr` | Double-quoted attribute values |
| `inUnQuotedAttr` | Unquoted attribute values |

## URI filters

URI filters encode values and, where appropriate, prevent blacklisted protocols such as `javascript:`, `data:`, and `vbscript:` from being used in URI attributes.

### Full URI

| Export | Context |
| --- | --- |
| `uriInSingleQuotedAttr` | Single-quoted attribute |
| `uriInDoubleQuotedAttr` | Double-quoted attribute |
| `uriInUnQuotedAttr` | Unquoted attribute |
| `uriInHTMLData` | HTML text/data |
| `uriInHTMLComment` | HTML comment |

### URI path or query

| Export | Context |
| --- | --- |
| `uriPathInSingleQuotedAttr` | Single-quoted attribute |
| `uriPathInDoubleQuotedAttr` | Double-quoted attribute |
| `uriPathInUnQuotedAttr` | Unquoted attribute |
| `uriPathInHTMLData` | HTML text/data |
| `uriPathInHTMLComment` | HTML comment |

The `uriQueryIn...` exports are aliases of the corresponding `uriPathIn...` exports.

### URI component

| Export | Context |
| --- | --- |
| `uriComponentInSingleQuotedAttr` | Single-quoted attribute |
| `uriComponentInDoubleQuotedAttr` | Double-quoted attribute |
| `uriComponentInUnQuotedAttr` | Unquoted attribute |
| `uriComponentInHTMLData` | HTML text/data |
| `uriComponentInHTMLComment` | HTML comment |

### URI fragment

| Export | Context |
| --- | --- |
| `uriFragmentInSingleQuotedAttr` | Single-quoted attribute |
| `uriFragmentInDoubleQuotedAttr` | Double-quoted attribute |
| `uriFragmentInUnQuotedAttr` | Unquoted attribute |
| `uriFragmentInHTMLData` | Alias of URI component HTML data |
| `uriFragmentInHTMLComment` | Alias of URI component HTML comment |

## CSS filters

| Export | Context |
| --- | --- |
| `inCSSQuotedDouble` | Double-quoted CSS string |
| `inCSSQuotedSingle` | Single-quoted CSS string |
| `inCSSUnquotedValue` | Unquoted CSS value |
| `inCSSUnquotedURL` | Unquoted `url()` value |
| `inCSSQuotedDoubleURL` | Double-quoted `url()` value |
| `inCSSQuotedSingleURL` | Single-quoted `url()` value |

## TypeScript types

The package exports `Filter` and `FilterValue` types.

```ts
import type { Filter, FilterValue } from "context-aware-xss";

const filter: Filter = (value: FilterValue) => String(value);
```

## Private filters

`_getPrivateFilters()` creates a fresh private filter object. `_privateFilters` exposes the default shared private filter object.

These exports are intended for advanced and internal use. They may change independently of the public filter API.

Readable private names include:

- `fromCodePoint`
- `decodeHtml`
- `getUriProtocol`
- `encodeHtmlData`
- `encodeHtmlComment`
- `encodeDoubleQuotedAttr`
- `encodeSingleQuotedAttr`
- `encodeUnquotedAttr`
- `encodeUri`
- `encodeUriComponent`
- `blockUnsafeUriProtocol`
- `encodeFullUri`
- `encodeFullUriAndBlockProtocol`
- `encodeCssUnquotedValue`
- `encodeCssDoubleQuotedValue`
- `encodeCssSingleQuotedValue`
- `encodeCssUnquotedUrl`
- `encodeCssDoubleQuotedUrl`
- `encodeCssSingleQuotedUrl`


## Development

```sh
npm install
npm run ci
```

Available scripts:

| Script | Purpose |
| --- | --- |
| `npm run build` | Build CommonJS and ESM output |
| `npm run build:declaration` | Generate TypeScript declarations |
| `npm run eslint` | Run ESLint |
| `npm test` | Build and run the test suite |
| `npm run ci` | Run lint, builds, declarations, and tests |

## Support

If context-aware-xss helps your project, please consider [sponsoring its maintenance](https://github.com/sponsors/jshemas). Sponsorship supports dependency updates, bug fixes, compatibility testing, documentation, and improvements to the library.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).

## Security

See [SECURITY.md](SECURITY.md) for security reporting instructions.
