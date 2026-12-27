<p align="center"><img src="docs/assets/banner.png" alt="deno-eta: Render YAML data through Eta templates in Deno" width="880"></p>
<p align="center"><strong>Render YAML data through Eta templates in Deno</strong></p>
<p align="center"><a href="https://github.com/conao3/deno-eta/stargazers"><img src="https://img.shields.io/github/stars/conao3/deno-eta?style=flat" alt="GitHub stars"></a></p>
<p align="center"><a href="#quick-start">Quick Start</a> | <a href="#example">Example</a> | <a href="#library-api">Library API</a> | <a href="#license">License</a></p>

Generating configuration files, reports, or boilerplate from structured YAML in Deno often requires wiring a YAML parser and template engine together by hand. `deno-eta` (`eta.ts`) is a single-file Deno CLI and library that parses YAML with `std/yaml` and renders it through Eta v2 templates. It validates that the YAML root is a mapping or sequence and exposes the parsed data as `it` inside templates.

## Quick Start

`deno-eta` is used directly from a local checkout of `eta.ts`.

```bash
git clone https://github.com/conao3/deno-eta.git
cd deno-eta
deno run eta.ts
```

Or import `renderYaml` directly in your Deno TypeScript code:

```ts
import { renderYaml } from "./eta.ts";

const template = "Hello, <%= it.name %> (<%= it.roles.join(', ') %>)!";
const yaml = `
name: Alice
roles:
  - admin
  - reviewer
`;

const output = await renderYaml(template, yaml);
console.log(output);
```

## Example

Evaluating the snippet above prints:

```text
Hello, Alice (admin, reviewer)!
```

## Library API

- `renderYaml(template: string, yaml: string): Promise<string>` parses `yaml` using `std/yaml` and renders `template` with Eta v2.
- **Root validation**: accepts YAML documents whose root value is a mapping or sequence.
- **Template binding**: binds parsed YAML data to Eta's `it` context variable.
- **Single-file layout**: both CLI execution and programmatic imports live in `eta.ts`.

## License

Licensed under the [Apache License 2.0](LICENSE).
