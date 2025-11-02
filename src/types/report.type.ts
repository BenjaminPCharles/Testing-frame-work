import type { Status } from "./status.type.js";
import type { TestCase } from "./test.type.js";

export type TestReport = { test: TestCase; description: string; status: Status };

export type DescribeReport = {
  description: string;
  uuid: string;
  nbPassed: number;
  nbFailed: number;
  status: Status;
};
