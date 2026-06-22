export type Account = {
  id: number;
  name: string;
  active: boolean;
};

type Severity = "low" | "medium" | "high" | null;

export type TestResult = {
  runId: string;
  testName: string;
  /** Test results without errors will have `null` severity. */
  severity: Severity;
  message: string;
};

type GroupedTest = {
  testName: string;
  message: string;
};

type RunGroup = {
  low?: GroupedTest[];
  medium?: GroupedTest[];
  high?: GroupedTest[];
};

export type GroupedResults = {
  [runId: string]: RunGroup;
};
