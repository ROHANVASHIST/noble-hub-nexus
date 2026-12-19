import { describe, expect, it } from "vitest";
import { getReadingProgressPatch, getReadingQueuePatch } from "./readingProgress";

describe("reading progress updates", () => {
  it("saves the current page and moves a newly opened paper into Reading", () => {
    expect(getReadingProgressPatch(4, 10, "to_read")).toEqual({
      last_read_page: 4,
      reading_progress: 40,
      status: "reading",
    });
  });

  it("keeps completed papers completed while their position is saved", () => {
    expect(getReadingProgressPatch(7, 10, "read")).toEqual({
      last_read_page: 7,
      reading_progress: 70,
    });
  });

  it("clamps the saved page to the document bounds", () => {
    expect(getReadingProgressPatch(14, 10, "reading")).toEqual({
      last_read_page: 10,
      reading_progress: 100,
    });
  });

  it("marks an explicitly finished queue item as complete", () => {
    expect(getReadingQueuePatch("read")).toEqual({ status: "read", reading_progress: 100 });
  });

  it("resets page and progress when a completed paper is queued to read again", () => {
    expect(getReadingQueuePatch("to_read")).toEqual({
      status: "to_read",
      last_read_page: 1,
      reading_progress: 0,
    });
  });
});