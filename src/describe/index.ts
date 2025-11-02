import { randomUUID } from "node:crypto";
import { describePromisesRegistry } from "../runner/index.js"; // ← Changer l'import
import type { DescribeReport } from "../types/report.type.js";
import type { Status } from "../types/status.type.js";
import type { TestCase } from "../types/test.type.js";
import { logEvolving } from "../utils/log-evolving.helper.js";

const tests: TestCase[] = [];

let describeReport: DescribeReport;

/**
 * Create a test
 * @param description - The description of the test
 * @param fn - The function to execute the test
 */
export function test(description: string, fn: () => void | Promise<void>) {
  tests.push({ uuid: randomUUID(), description, fn });
}

/**
 * Describe a test suite
 */
export async function describe(description: string, fn: () => void | Promise<void>): Promise<void> {
  describeReport = {
    description,
    uuid: randomUUID(),
    nbPassed: 0,
    nbFailed: 0,
    status: "running",
  };

  console.log(describeReport.description);

  // Describe promise
  const describePromise = (async () => {
    try {
      await Promise.resolve(fn());
    } catch (_) {
      // continue running tests even if the describe body throws
    } finally {
      let currentTestDescription = "";
      for (const test of tests) {
        // test starting

        try {
      

          await Promise.resolve(test.fn());

          editReport({
            uuid: test.uuid,
            nbPassed: true,
            nbFailed: false,
          });

          // test finished (passed)
          logEvolving({
            nbPassed: describeReport.nbPassed,
            nbFailed: describeReport.nbFailed,
          });
        } catch {
          currentTestDescription = test.description;
          editReport({
            uuid: test.uuid,
            nbPassed: false,
            nbFailed: true,
          });

          // test finished (failed)
          logEvolving({
            nbPassed: describeReport.nbPassed,
            nbFailed: describeReport.nbFailed,
          });
        }
      }

      // finalize suite status once all tests are done
      describeReport.status = describeReport.nbFailed > 0 ? "failed" : "passed";

      logEvolving({
        ...(describeReport.nbFailed > 0
          ? { description: `\x1b[41m ${currentTestDescription} \x1b[0m` }
          : { description: `\x1b[42m Test passed with success\x1b[0m` }),
        nbPassed: describeReport.nbPassed,
        nbFailed: describeReport.nbFailed,
      });

      console.log();
    }
  })();

  // Add describe promise into registry
  describePromisesRegistry.add(describePromise);

  // Remove promise into registry when it finished
  describePromise.finally(() => {
    describePromisesRegistry.delete(describePromise);
  });

  return describePromise;
}

/**
 * Edit the test or describe report
 * @param params - The parameters to edit the report
 */
function editReport(
  params:
     {
        uuid: string;
        nbPassed?: boolean;
        nbFailed?: boolean;
        status?: Status;
      },
) {
    describeReport.nbPassed += params.nbPassed ? 1 : 0;
    describeReport.nbFailed += params.nbFailed ? 1 : 0;

    // keep "running" until finalization after the loop
    if (params.status) {
      describeReport.status = params.status;
    }
  
}

export { expect } from "../expect/index.js";
