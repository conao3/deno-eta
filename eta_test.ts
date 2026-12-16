import { renderYaml } from "./eta.ts";

function equal(actual: unknown, expected: unknown): void {
  if (!Object.is(actual, expected)) {
    throw new Error(
      `Expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`,
    );
  }
}

function includes(actual: string, expected: string): void {
  if (!actual.includes(expected)) {
    throw new Error(
      `Expected ${JSON.stringify(actual)} to contain ${
        JSON.stringify(expected)
      }`,
    );
  }
}

async function rejects(
  rendered: Promise<string>,
  message: string,
): Promise<void> {
  try {
    await rendered;
  } catch (error) {
    if (!(error instanceof Error)) throw error;
    includes(error.message, message);
    return;
  }
  throw new Error(`Expected a rejection containing "${message}"`);
}

Deno.test("renders a YAML mapping with Eta's default escaping", async () => {
  equal(
    await renderYaml("Hello, <%= it.name %>!", 'name: "<John>"'),
    "Hello, &lt;John&gt;!",
  );
});

Deno.test("renders a YAML sequence", async () => {
  equal(await renderYaml("<%= it[1] %>", "- first\n- second"), "second");
});

Deno.test("accepts an empty render result", async () => {
  equal(await renderYaml("", "{}"), "");
});

Deno.test("rejects empty YAML, null, and scalar roots", async () => {
  for (const yaml of ["", "null", "false", "42", "John"]) {
    await rejects(
      renderYaml("", yaml),
      "YAML data must be a mapping or sequence.",
    );
  }
});

Deno.test("labels YAML parsing and template errors separately", async () => {
  await rejects(renderYaml("", "name: [John"), "Invalid YAML:");
  await rejects(
    renderYaml("<%= it.missing.name %>", "{}"),
    "Eta rendering failed:",
  );
});

async function command(
  entry: string,
  args: string[] = [],
  read = false,
): Promise<{ code: number; stdout: string; stderr: string }> {
  const cwd = new URL(".", import.meta.url);
  const { code, stdout, stderr } = await new Deno.Command(Deno.execPath(), {
    args: [
      "run",
      "--cached-only",
      "--no-lock",
      "--no-prompt",
      ...(read ? ["--allow-read=testdata"] : []),
      entry,
      ...args,
    ],
    cwd,
    stdout: "piped",
    stderr: "piped",
  }).output();
  const decoder = new TextDecoder();
  return {
    code,
    stdout: decoder.decode(stdout),
    stderr: decoder.decode(stderr),
  };
}

Deno.test("importing the entry point is silent", async () => {
  const result = await command("testdata/import.ts");
  equal(result.code, 0);
  equal(result.stdout, "");
  equal(result.stderr, "");
});

Deno.test("running without arguments preserves the original demo", async () => {
  const result = await command("eta.ts");
  equal(result.code, 0);
  equal(result.stdout, "hello\nThe answer to everything is John\n");
  equal(result.stderr, "");
});

Deno.test("help and invalid invocation work without read permission", async () => {
  for (const flag of ["-h", "--help"]) {
    const help = await command("eta.ts", [flag]);
    equal(help.code, 0);
    includes(help.stdout, "Usage:");
    equal(help.stderr, "");
  }
  for (const args of [["testdata/greeting.eta"], ["--unknown", "data.yaml"]]) {
    const invalid = await command("eta.ts", args);
    equal(invalid.code, 2);
    equal(invalid.stdout, "");
    includes(invalid.stderr, "Usage:");
  }
});

Deno.test("file CLI writes only the exact rendered text", async () => {
  const result = await command(
    "eta.ts",
    ["--", "testdata/greeting.eta", "testdata/data.yaml"],
    true,
  );
  equal(result.code, 0);
  equal(result.stdout, "Hello, Naomi 雪!");
  equal(result.stderr, "");
});

Deno.test("file CLI reports read and parse errors without partial output", async () => {
  const cases = [
    [
      ["testdata/absent.eta", "testdata/data.yaml"],
      true,
      "Could not read template",
    ],
    [
      ["testdata/greeting.eta", "testdata/absent.yaml"],
      true,
      "Could not read YAML data",
    ],
    [
      ["testdata/greeting.eta", "testdata/data.yaml"],
      false,
      "Could not read template",
    ],
    [["testdata/greeting.eta", "testdata/invalid.yaml"], true, "Invalid YAML:"],
  ] as const;
  for (const [args, read, message] of cases) {
    const result = await command("eta.ts", [...args], read);
    equal(result.code, 1);
    equal(result.stdout, "");
    includes(result.stderr, message);
  }
});
