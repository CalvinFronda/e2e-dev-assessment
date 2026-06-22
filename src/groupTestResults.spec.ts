import { groupTestResults } from "./groupTestResults";
import type { TestResult } from "./types";

describe("groupTestResults", () => {
  it("returns an empty object if given an empty array", () => {
    expect(groupTestResults([])).toEqual({});
  });

  it("doesnt include passing tests", () => {
    const input: TestResult[] = [
      {
        runId: "run-001",
        testName: "login",
        severity: null,
        message: "",
      },
      {
        runId: "run-001",
        testName: "logout",
        severity: null,
        message: "",
      },
    ];

    expect(groupTestResults(input)).toEqual({});
  });

  it("groups results by runId", () => {
    const input: TestResult[] = [
      {
        runId: "run-001",
        testName: "test1",
        severity: "low",
        message: "error",
      },

      {
        runId: "run-002",
        testName: "test1",
        severity: "medium",
        message: "error",
      },
    ];

    const expected = {
      "run-001": {
        low: [{ testName: "test1", message: "error" }],
      },
      "run-002": {
        medium: [{ testName: "test1", message: "error" }],
      },
    };

    const result = groupTestResults(input);

    expect(result).toEqual(expected);
  });

  it("groups results by runId and severity", () => {
    const input: TestResult[] = [
      {
        runId: "run-001",
        testName: "test1",
        severity: "low",
        message: "error",
      },
      {
        runId: "run-001",
        testName: "test2",
        severity: "high",
        message: "error",
      },
      {
        runId: "run-002",
        testName: "test1",
        severity: "medium",
        message: "error",
      },
    ];

    const expected = {
      "run-001": {
        low: [{ testName: "test1", message: "error" }],
        high: [{ testName: "test2", message: "error" }],
      },
      "run-002": {
        medium: [{ testName: "test1", message: "error" }],
      },
    };

    const result = groupTestResults(input);

    expect(result).toEqual(expected);
  });

  it("should only return failed tests with runId", () => {
    const input: TestResult[] = [
      {
        runId: "run-001",
        testName: "login",
        severity: null, // passes
        message: "",
      },
      {
        runId: "run-001",
        testName: "dashboard",
        severity: "low", // fails
        message: "error",
      },
    ];

    const results = groupTestResults(input);

    expect(results).toEqual({
      "run-001": {
        low: [{ testName: "dashboard", message: "error" }],
      },
    });
  });

  it("groups severity with correct key", () => {
    const input: TestResult[] = [
      {
        runId: "run-001",
        testName: "api down",
        severity: "high",
        message: "error",
      },
    ];

    const result = groupTestResults(input);

    expect(result["run-001"].low).toBeUndefined();
    expect(result["run-001"].medium).toBeUndefined();
    expect(result["run-001"].high).toBeDefined();
  });

  it("groups multiple failures with the same severity", () => {
    const input: TestResult[] = [
      {
        runId: "run-001",
        testName: "test A",
        severity: "medium",
        message: "Error A",
      },
      {
        runId: "run-001",
        testName: "test B",
        severity: "medium",
        message: "Error B",
      },
    ];

    expect(groupTestResults(input)).toEqual({
      "run-001": {
        medium: [
          { testName: "test A", message: "Error A" },
          { testName: "test B", message: "Error B" },
        ],
      },
    });
  });

  it("should only show testName and message in output", () => {
    const input: TestResult[] = [
      {
        runId: "run-001",
        testName: "test A",
        severity: "low",
        message: "error",
      },
    ];

    const item = groupTestResults(input)["run-001"].low![0];
    const expected = ["testName", "message"];

    expect(Object.keys(item)).toEqual(expected);
  });

  it("does not mutate the original input array", () => {
    const input: TestResult[] = [
      {
        runId: "run-001",
        testName: "test A",
        severity: "low",
        message: "error",
      },
    ];
    const copy = JSON.stringify(input);

    groupTestResults(input);

    expect(JSON.stringify(input)).toBe(copy);
  });
});
