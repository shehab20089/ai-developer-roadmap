import { beforeEach, describe, expect, it } from "vitest";

import { useProgressStore } from "./useProgressStore";

describe("useProgressStore", () => {
  beforeEach(() => {
    useProgressStore.setState({ completed: {} });
  });

  it("toggles a course on and off", () => {
    useProgressStore.getState().toggle("cc101");
    expect(useProgressStore.getState().completed.cc101).toBe(true);
    useProgressStore.getState().toggle("cc101");
    expect(useProgressStore.getState().completed.cc101).toBe(false);
  });

  it("resets all progress", () => {
    useProgressStore.getState().toggle("api");
    useProgressStore.getState().reset();
    expect(useProgressStore.getState().completed).toEqual({});
  });
});
