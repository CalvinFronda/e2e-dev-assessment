import type { TestResult, GroupedResults } from "./types";

export function groupTestResults(results: TestResult[]): GroupedResults {
  const grouped: GroupedResults = {};

  // loop through each test
  for (const result of results) {
    // severity === null means test passed. dont include in group
    if (result.severity === null) continue;

    // create group key with runId if doesnt exist
    if (!grouped[result.runId]) {
      grouped[result.runId] = {};
    }

    const run = grouped[result.runId];

    // group by severity
    if (!run[result.severity]) {
      run[result.severity] = [];
    }

    run[result.severity]!.push({
      testName: result.testName,
      message: result.message,
    });
  }

  return grouped;
}
