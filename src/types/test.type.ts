export type TestCase = { uuid: string; description: string; fn: () => void | Promise<void> };
