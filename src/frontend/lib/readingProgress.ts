export type ReadingStatus = "to_read" | "reading" | "read";

export function getReadingProgressPatch(
  page: number,
  totalPages: number,
  currentStatus: ReadingStatus,
) {
  const safeTotalPages = Number.isFinite(totalPages)
    ? Math.max(1, Math.floor(totalPages))
    : 1;
  const safePage = Number.isFinite(page)
    ? Math.min(safeTotalPages, Math.max(1, Math.floor(page)))
    : 1;

  return {
    last_read_page: safePage,
    reading_progress: Math.round((safePage / safeTotalPages) * 100),
    ...(currentStatus === "to_read" ? { status: "reading" as const } : {}),
  };
}

export function getReadingQueuePatch(status: ReadingStatus) {
  if (status === "to_read") {
    return { status, last_read_page: 1, reading_progress: 0 };
  }

  if (status === "read") {
    return { status, reading_progress: 100 };
  }

  return { status };
}