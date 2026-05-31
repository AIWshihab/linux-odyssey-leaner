import type { SimulatedNode, SimulatorState } from "@/types";
import { parseCommand, type ParsedCommand } from "./CommandParser";

export interface CommandResult {
  stdout: string;
  stderr: string;
  exitCode: number;
  explanation?: string;
}

function resolvePath(cwd: string, path: string): string {
  if (path.startsWith("/")) return path;
  const parts = cwd.split("/").filter(Boolean);
  for (const segment of path.split("/")) {
    if (segment === "..") {
      parts.pop();
    } else if (segment && segment !== ".") {
      parts.push(segment);
    }
  }
  return "/" + parts.join("/");
}

function getNode(fs: SimulatedNode, path: string): SimulatedNode | null {
  const parts = path.split("/").filter(Boolean);
  let node = fs;
  for (const part of parts) {
    if (node.type !== "directory" || !node.children) return null;
    const child = node.children[part];
    if (!child) return null;
    node = child;
  }
  return node;
}

function getParent(fs: SimulatedNode, path: string): { parent: SimulatedNode | null; name: string } {
  const parts = path.split("/").filter(Boolean);
  const name = parts.pop() || "";
  let node = fs;
  for (const part of parts) {
    if (node.type !== "directory" || !node.children) return { parent: null, name };
    const child = node.children[part];
    if (!child) return { parent: null, name };
    node = child;
  }
  return { parent: node, name };
}

function modeString(mode: number): string {
  const perms = ["r", "w", "x"];
  let s = "";
  for (let i = 8; i >= 0; i--) {
    s += mode & (1 << i) ? perms[i % 3] : "-";
  }
  return s;
}

function formatLs(node: SimulatedNode, name: string, long: boolean): string {
  if (!long) return name;
  const type = node.type === "directory" ? "d" : node.type === "link" ? "l" : "-";
  return `${type}${modeString(node.mode)} ${node.owner} ${node.group} ${node.size.toString().padStart(6)} ${name}`;
}

function checkPermission(node: SimulatedNode, user: string, perm: "r" | "w" | "x"): boolean {
  if (user === "root") return true;
  let bits = 0;
  if (node.owner === user) bits = (node.mode >> 6) & 0o7;
  else if (node.group === user) bits = (node.mode >> 3) & 0o7;
  else bits = node.mode & 0o7;
  const idx = perm === "r" ? 2 : perm === "w" ? 1 : 0;
  return Boolean((bits >> idx) & 1);
}

export function executeCommand(input: string, state: SimulatorState): CommandResult {
  const parsed = parseCommand(input);
  if (!parsed.command) return { stdout: "", stderr: "", exitCode: 0 };

  const user = state.env.USER || "root";

  switch (parsed.command) {
    case "pwd":
      return { stdout: state.cwd, stderr: "", exitCode: 0 };

    case "ls": {
      const path = resolvePath(state.cwd, parsed.args[0] || ".");
      const node = getNode(state.fs, path);
      if (!node) return { stdout: "", stderr: `ls: cannot access '${parsed.args[0]}': No such file or directory`, exitCode: 2 };
      if (!checkPermission(node, user, "r")) return { stdout: "", stderr: `ls: cannot open directory '${path}': Permission denied`, exitCode: 2 };
      if (node.type === "directory" && node.children) {
        const names = Object.keys(node.children);
        if (parsed.flags["a"] || parsed.flags["all"]) {
          names.unshift("..", ".");
        }
        const lines = names.map((n) => {
          const child = n === "." ? node : n === ".." ? getNode(state.fs, path + "/..") || node : node.children![n];
          return formatLs(child, n, parsed.flags["l"] as boolean);
        });
        return { stdout: lines.join("\n"), stderr: "", exitCode: 0 };
      }
      return { stdout: formatLs(node, node.name, parsed.flags["l"] as boolean), stderr: "", exitCode: 0 };
    }

    case "cd": {
      const target = parsed.args[0] || state.env.HOME || "/";
      const path = resolvePath(state.cwd, target);
      const node = getNode(state.fs, path);
      if (!node) return { stdout: "", stderr: `bash: cd: ${target}: No such file or directory`, exitCode: 1 };
      if (node.type !== "directory") return { stdout: "", stderr: `bash: cd: ${target}: Not a directory`, exitCode: 1 };
      if (!checkPermission(node, user, "x")) return { stdout: "", stderr: `bash: cd: ${target}: Permission denied`, exitCode: 1 };
      return { stdout: "", stderr: "", exitCode: 0, explanation: undefined };
    }

    case "mkdir": {
      const target = parsed.args[0];
      if (!target) return { stdout: "", stderr: "mkdir: missing operand", exitCode: 1 };
      const path = resolvePath(state.cwd, target);
      const { parent, name } = getParent(state.fs, path);
      if (!parent) return { stdout: "", stderr: `mkdir: cannot create directory '${target}': No such file or directory`, exitCode: 1 };
      if (!checkPermission(parent, user, "w")) return { stdout: "", stderr: `mkdir: cannot create directory '${target}': Permission denied`, exitCode: 1 };
      if (parent.children && parent.children[name]) return { stdout: "", stderr: `mkdir: cannot create directory '${target}': File exists`, exitCode: 1 };
      if (!parent.children) parent.children = {};
      parent.children[name] = {
        name,
        type: "directory",
        mode: 0o755,
        owner: user,
        group: user,
        modifiedAt: Date.now(),
        size: 4096,
        children: {},
      };
      return { stdout: "", stderr: "", exitCode: 0 };
    }

    case "touch": {
      const target = parsed.args[0];
      if (!target) return { stdout: "", stderr: "touch: missing file operand", exitCode: 1 };
      const path = resolvePath(state.cwd, target);
      const { parent, name } = getParent(state.fs, path);
      if (!parent || !parent.children) return { stdout: "", stderr: `touch: cannot touch '${target}': No such file or directory`, exitCode: 1 };
      if (!checkPermission(parent, user, "w")) return { stdout: "", stderr: `touch: cannot touch '${target}': Permission denied`, exitCode: 1 };
      if (parent.children[name]) {
        parent.children[name].modifiedAt = Date.now();
      } else {
        parent.children[name] = {
          name,
          type: "file",
          mode: 0o644,
          owner: user,
          group: user,
          content: "",
          modifiedAt: Date.now(),
          size: 0,
        };
      }
      return { stdout: "", stderr: "", exitCode: 0 };
    }

    case "cat": {
      const target = parsed.args[0];
      if (!target) return { stdout: "", stderr: "cat: missing file operand", exitCode: 1 };
      const path = resolvePath(state.cwd, target);
      const node = getNode(state.fs, path);
      if (!node) return { stdout: "", stderr: `cat: ${target}: No such file or directory`, exitCode: 1 };
      if (node.type === "directory") return { stdout: "", stderr: `cat: ${target}: Is a directory`, exitCode: 1 };
      if (!checkPermission(node, user, "r")) return { stdout: "", stderr: `cat: ${target}: Permission denied`, exitCode: 1 };
      return { stdout: node.content || "", stderr: "", exitCode: 0 };
    }

    case "rm": {
      const target = parsed.args[0];
      if (!target) return { stdout: "", stderr: "rm: missing operand", exitCode: 1 };
      const path = resolvePath(state.cwd, target);
      const { parent, name } = getParent(state.fs, path);
      if (!parent || !parent.children || !parent.children[name]) return { stdout: "", stderr: `rm: cannot remove '${target}': No such file or directory`, exitCode: 1 };
      const node = parent.children[name];
      if (node.type === "directory" && !parsed.flags["r"] && !parsed.flags["R"]) {
        return { stdout: "", stderr: `rm: cannot remove '${target}': Is a directory`, exitCode: 1 };
      }
      if (!checkPermission(parent, user, "w")) return { stdout: "", stderr: `rm: cannot remove '${target}': Permission denied`, exitCode: 1 };
      if (path === "/" || path === state.cwd) {
        return { stdout: "", stderr: `rm: it is dangerous to operate recursively on '/'`, exitCode: 1, explanation: "The root directory / contains the entire filesystem. Deleting it would destroy the system." };
      }
      delete parent.children[name];
      return { stdout: "", stderr: "", exitCode: 0 };
    }

    case "clear":
      return { stdout: "__CLEAR__", stderr: "", exitCode: 0 };

    case "echo":
      return { stdout: parsed.args.join(" "), stderr: "", exitCode: 0 };

    case "help":
      return {
        stdout: `Available commands: pwd, ls, cd, mkdir, touch, cat, rm, echo, clear, ps, whoami, env`,
        stderr: "",
        exitCode: 0,
      };

    case "ps": {
      if (parsed.flags["aux"] || parsed.flags["ef"]) {
        const lines = state.processes.map((p) =>
          `${p.user.padEnd(8)} ${p.pid.toString().padStart(5)} ${p.cpu.toString().padStart(3)} ${p.mem.toString().padStart(3)} ${p.status.padStart(7)} ${p.command}`
        );
        return { stdout: `USER     PID CPU MEM  STATUS COMMAND\n${lines.join("\n")}`, stderr: "", exitCode: 0 };
      }
      return { stdout: `  PID TTY          TIME CMD\n${state.processes.filter((p) => p.command === "bash").map((p) => ` ${p.pid.toString().padStart(5)} pts/0    00:00:00 ${p.command}`).join("\n")}`, stderr: "", exitCode: 0 };
    }

    case "whoami":
      return { stdout: user, stderr: "", exitCode: 0 };

    case "env": {
      const lines = Object.entries(state.env).map(([k, v]) => `${k}=${v}`);
      return { stdout: lines.join("\n"), stderr: "", exitCode: 0 };
    }

    default:
      return { stdout: "", stderr: `${parsed.command}: command not found`, exitCode: 127, explanation: `The command '${parsed.command}' is not recognized. Try 'help' to see available commands.` };
  }
}

export { resolvePath, getNode, getParent };
