import { register } from "node:module";
import { pathToFileURL } from "node:url";
import { glob } from "glob";

/**
 * Registry of all async describe() promises
 * Used to wait for all tests to complete
 */
export const describePromisesRegistry = new Set<Promise<void>>();

/**
 * Run all test files matching the pattern
 */
export async function runTests(pattern?: string): Promise<void> {
  // Register tsx/esm loader
  // If error, continue without it
  // This is not critical, as the user can still use the framework without it
  try {
    await register("tsx/esm", pathToFileURL("./"));
  } catch (_) {}

  // Get project root
  const projectRoot = process.cwd();
  const testPattern = pattern || process.argv[2] || "**/*.test.ts";

  // Get all test files
  const files = await glob(testPattern, {
    cwd: projectRoot,
    ignore: ["node_modules/**", "dist/**", ".git/**"],
    absolute: true,
  });

  // If no test files found, log and return
  if (files.length === 0) {
    console.log("No test files found.");
    return;
  }

  // Log number of test files found
  console.log(`Found ${files.length} test file(s) to run...\n`);

  // Import all test files (top-level code executes, describe() is called)
  for (const file of files) {
    try {
      const fileUrl = pathToFileURL(file).href;
      await import(fileUrl);
    } catch (error) {
      console.error(`Error importing ${file}:`, error);
      throw error;
    }
  }

  // Wait for all describe() promises to complete
  if (describePromisesRegistry.size > 0) {
    await Promise.all(Array.from(describePromisesRegistry));
  }
}
