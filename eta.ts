import { parse } from "https://deno.land/std@0.189.0/yaml/parse.ts";
import { render } from "https://deno.land/x/eta@v2.2.0/mod.ts";

function describeError(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function isYamlCollection(value: unknown): value is object {
  if (Array.isArray(value)) return true;
  if (typeof value !== "object" || value === null) return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

/** Render a trusted Eta template with a YAML mapping or sequence as `it`. */
export async function renderYaml(
  template: string,
  yaml: string,
): Promise<string> {
  let data: unknown;
  try {
    data = parse(yaml);
  } catch (error) {
    throw new Error(`Invalid YAML: ${describeError(error)}`, { cause: error });
  }

  if (!isYamlCollection(data)) {
    throw new Error("YAML data must be a mapping or sequence.");
  }

  let result: unknown;
  try {
    result = await render(template, data);
  } catch (error) {
    throw new Error(`Eta rendering failed: ${describeError(error)}`, {
      cause: error,
    });
  }
  if (typeof result !== "string") {
    throw new Error("Eta did not return rendered text.");
  }

  return result;
}

const usage =
  `Usage: deno run --allow-read eta.ts [--] <template.eta> <data.yaml>
Without arguments, run the built-in example (no file access).
Use -h or --help to show this help.`;

async function readInput(kind: string, path: string): Promise<string> {
  try {
    return await Deno.readTextFile(path);
  } catch (error) {
    throw new Error(
      `Could not read ${kind} "${path}": ${describeError(error)}`,
      { cause: error },
    );
  }
}

async function main(args: string[]): Promise<number> {
  if (args.length === 0) {
    const rendered = await renderYaml(
      "The answer to everything is <%= it.name %>",
      "name: John\nage: 30\n",
    );
    console.log("hello");
    console.log(rendered);
    return 0;
  }

  if (args.length === 1 && (args[0] === "--help" || args[0] === "-h")) {
    console.log(usage);
    return 0;
  }

  const positional = args[0] === "--" ? args.slice(1) : args;
  if (
    positional.length !== 2 ||
    (args[0] !== "--" && positional.some((arg) => arg.startsWith("-")))
  ) {
    console.error(usage);
    return 2;
  }

  const template = await readInput("template", positional[0]);
  const yaml = await readInput("YAML data", positional[1]);
  const rendered = await renderYaml(template, yaml);
  const writer = Deno.stdout.writable.getWriter();
  try {
    await writer.write(new TextEncoder().encode(rendered));
  } finally {
    writer.releaseLock();
  }
  return 0;
}

if (import.meta.main) {
  try {
    const status = await main(Deno.args);
    if (status !== 0) Deno.exit(status);
  } catch (error) {
    console.error(`deno-eta: ${describeError(error)}`);
    Deno.exit(1);
  }
}
