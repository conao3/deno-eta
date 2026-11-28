<p align="center"><img src="docs/assets/banner.png" alt="deno-eta: Render YAML data through Eta templates in Deno" width="880"></p>

<p align="center"><strong>Render YAML data through Eta templates in Deno</strong></p>

<p align="center"><a href="https://github.com/conao3/deno-eta/stargazers"><img src="https://img.shields.io/github/stars/conao3/deno-eta?style=flat" alt="GitHub stars"></a></p>

<p align="center"><a href="#usage">Usage</a> | <a href="#example">Example</a> | <a href="#dependencies">Dependencies</a> | <a href="#license">License</a></p>

<h1 align="center">deno-eta</h1>


A Deno module demonstrating integration of the Eta template engine with YAML data parsing.

## Overview

This project showcases how to combine YAML configuration parsing with Eta's lightweight templating capabilities in Deno. It provides a simple example of loading structured data and rendering dynamic templates.

## Features

- YAML parsing using Deno's standard library
- Template rendering with Eta v2.2.0
- Clean, minimal implementation

## Requirements

- [Deno](https://deno.land/) 1.x or later

## Usage

Run the example directly:

```bash
deno run --allow-read eta.ts
```

## Example

The module demonstrates parsing YAML data and rendering it through an Eta template:

```typescript
import { parse } from "https://deno.land/std@0.189.0/yaml/parse.ts";
import { render } from "https://deno.land/x/eta@v2.2.0/mod.ts";

const data = parse(`
name: John
age: 30
`);

const tmpl = "The answer to everything is <%= it.name %>";
console.log(render(tmpl, data));
```

## Dependencies

| Package | Version | Source |
|---------|---------|--------|
| deno_std/yaml | 0.189.0 | [deno.land/std](https://deno.land/std@0.189.0/yaml) |
| eta | 2.2.0 | [deno.land/x/eta](https://deno.land/x/eta@v2.2.0) |

## License

MIT
