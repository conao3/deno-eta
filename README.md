<p align="center"><img src="docs/assets/banner.png" alt="deno-eta: Render YAML data through Eta templates in Deno" width="880"></p>

<p align="center"><strong>Render YAML data through Eta templates in Deno</strong></p>

<p align="center"><a href="https://github.com/conao3/deno-eta/stargazers"><img src="https://img.shields.io/github/stars/conao3/deno-eta?style=flat" alt="GitHub stars"></a></p>

<p align="center"><a href="#usage">Usage</a> | <a href="#library">Library</a> | <a href="#development">Development</a> | <a href="#license">License</a></p>

<h1>deno-eta</h1>

Render an [Eta](https://eta.js.org/) template using a YAML file or string. The
parsed YAML mapping or sequence is available as `it`.

## Usage

Run the built-in example with no arguments:

```sh
deno run eta.ts
```

Or render a template with your own data. Given `greeting.eta`:

```eta
Hello, <%= it.name %>!
```

and `data.yaml`:

```yaml
name: John
```

run:

```sh
deno run --allow-read=greeting.eta,data.yaml eta.ts greeting.eta data.yaml
```

This writes `Hello, John!` to standard output. The file mode writes only the
rendered text, without adding a newline. Use `--` before the paths if either
path starts with a dash. Run `deno run eta.ts --help` for help.

Invalid arguments exit with status 2. File-reading, YAML, and rendering errors
go to standard error and exit with status 1. Empty YAML and scalar roots are
rejected; use a mapping or sequence.

Only render trusted templates. Eta templates can execute JavaScript with the
permissions of the Deno process.

## Library

```ts
import { renderYaml } from "./eta.ts";

const output = await renderYaml("Hello, <%= it.name %>!", "name: John");
console.log(output);
```

Importing the module does not run the CLI or print the example.

## Development

The project uses Deno, standard-library YAML 0.189.0, and Eta 2.2.0. Deno may
need to fetch those pinned dependencies on first use. With a populated cache,
these checks can run without a network connection using Deno 2.9.9:

```sh
deno fmt --check --ignore=testdata/invalid.yaml
deno lint
deno check --cached-only --no-lock eta.ts eta_test.ts
deno test --cached-only --no-lock --allow-run=deno eta_test.ts
```

The tests cover the renderer and run the CLI in a subprocess with cached
dependencies. They need no external services.

## License

Apache-2.0. See [LICENSE](LICENSE).
