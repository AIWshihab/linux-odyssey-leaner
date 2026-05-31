export interface ParsedCommand {
  raw: string;
  command: string;
  args: string[];
  flags: Record<string, boolean | string>;
  redirects: { type: "stdout" | "stderr"; target: string }[];
}

export function parseCommand(input: string): ParsedCommand {
  const trimmed = input.trim();
  if (!trimmed) {
    return { raw: trimmed, command: "", args: [], flags: {}, redirects: [] };
  }

  const tokens: string[] = [];
  let current = "";
  let inQuote: string | null = null;

  for (const char of trimmed) {
    if (char === " " && !inQuote) {
      if (current) {
        tokens.push(current);
        current = "";
      }
    } else if ((char === '"' || char === "'") && !inQuote) {
      inQuote = char;
    } else if (char === inQuote) {
      inQuote = null;
    } else {
      current += char;
    }
  }
  if (current) tokens.push(current);

  const command = tokens[0] || "";
  const args: string[] = [];
  const flags: Record<string, boolean | string> = {};
  const redirects: ParsedCommand["redirects"] = [];

  for (let i = 1; i < tokens.length; i++) {
    const token = tokens[i];
    if (token === ">" || token === ">>") {
      if (tokens[i + 1]) {
        redirects.push({ type: "stdout", target: tokens[i + 1] });
        i++;
      }
    } else if (token === "2>") {
      if (tokens[i + 1]) {
        redirects.push({ type: "stderr", target: tokens[i + 1] });
        i++;
      }
    } else if (token.startsWith("--")) {
      const eq = token.indexOf("=");
      if (eq > -1) {
        flags[token.slice(2, eq)] = token.slice(eq + 1);
      } else {
        flags[token.slice(2)] = true;
      }
    } else if (token.startsWith("-")) {
      for (const f of token.slice(1)) {
        flags[f] = true;
      }
    } else {
      args.push(token);
    }
  }

  return { raw: trimmed, command, args, flags, redirects };
}
