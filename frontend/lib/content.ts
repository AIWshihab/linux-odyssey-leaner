export const worlds = [
  {
    id: "survival",
    name: "World 1: Survival",
    desc: "Terminal, navigation, files, and basic commands.",
    color: "#00ff88",
    lessons: ["Terminal basics", "Filesystem navigation", "Reading files", "Hidden files"],
  },
  {
    id: "apprentice",
    name: "World 2: Apprentice",
    desc: "Users, groups, permissions, and processes.",
    color: "#00ccff",
    lessons: ["Users and groups", "File permissions", "Processes", "Signals"],
  },
  {
    id: "operator",
    name: "World 3: Operator",
    desc: "Networking, DNS, SSH, and logs.",
    color: "#ffaa00",
    lessons: ["Network inspection", "DNS lookups", "SSH workflow", "System logs"],
  },
  {
    id: "builder",
    name: "World 4: Builder",
    desc: "Bash scripting, variables, loops, and automation.",
    color: "#ff5555",
    lessons: ["Shell variables", "Conditionals", "Loops", "Automation scripts"],
  },
  {
    id: "administrator",
    name: "World 5: Administrator",
    desc: "Package management, systemd, backups, and storage.",
    color: "#aa66ff",
    lessons: ["Packages", "Services", "Storage", "Backups"],
  },
];

export const currentWorld = worlds[0];
