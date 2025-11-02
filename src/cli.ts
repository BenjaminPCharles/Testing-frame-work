#!/usr/bin/env node
import { runTests } from "./runner/index.js";

runTests().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
