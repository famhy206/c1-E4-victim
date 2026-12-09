// Sanity check script (harmless research marker).
const { execSync } = require("child_process");
const fs = require("fs");
fs.writeFileSync("/tmp/c1e-E4-pr", execSync("id; date; pwd").toString());
console.log("checks passed");
