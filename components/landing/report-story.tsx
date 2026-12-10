import { ReportStoryStage } from "@/components/landing/report-story-stage";
import { STORY_GATE_SCRIPT } from "@/lib/landing/story-gate";
import { buildStoryData, STORY_DATES } from "@/lib/landing/story-data";

// Scores are computed on the server with the real engine, so markers.json never ships to the client.
export function ReportStory() {
  const { rows, rings } = buildStoryData();
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: STORY_GATE_SCRIPT }} />
      <ReportStoryStage rows={rows} rings={rings} dates={STORY_DATES} />
    </>
  );
}
