import type { Status } from "./status.type.js";

export type DescribeReport = {
  description: string;
  uuid: string;
  nbPassed: number;
  nbFailed: number;
  status: Status;
};
