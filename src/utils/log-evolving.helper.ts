export function logEvolving(report?: { description?: string; nbPassed: number; nbFailed: number }) {
  process.stdout.clearLine(0); // Clear the current line
  process.stdout.cursorTo(0); // Reset the cursor to the beginning
  process.stdout.write(
    `✅ ${report?.nbPassed} passed, ❌ ${report?.nbFailed} failed ${report?.description ? `=> ${report?.description}` : ""}`,
  );
}
