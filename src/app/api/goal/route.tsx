import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";
import { PHONE_CONFIGS } from "@/lib/device-configs";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const startDateParam = searchParams.get("start") || "";
  const deadline = searchParams.get("deadline") || "";
  const title = searchParams.get("title") || "Goal";
  const model = searchParams.get("model") || "iphone-15";

  const config = PHONE_CONFIGS[model] || PHONE_CONFIGS["iphone-15"];
  const { width, height, safeArea } = config;

  // Calculate content area
  const contentTop = height * safeArea.top;
  const contentBottom = height * safeArea.bottom;
  const contentHeight = height - contentTop - contentBottom;
  const contentLeft = width * safeArea.left;
  const contentRight = width * safeArea.right;
  const contentWidth = width - contentLeft - contentRight;

  // Calculate days using start date → deadline
  const today = new Date();
  const startDate = startDateParam ? new Date(startDateParam) : new Date(today.getFullYear(), 0, 1);
  const deadlineDate = deadline ? new Date(deadline) : new Date(today.getFullYear(), 11, 31);
  const totalMs = deadlineDate.getTime() - today.getTime();
  const daysLeft = Math.max(0, Math.ceil(totalMs / (1000 * 60 * 60 * 24)));
  const isComplete = daysLeft <= 0;

  // Total span from start to deadline
  const totalDays = Math.ceil((deadlineDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  const daysPassed = Math.ceil((today.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  const clampedTotal = Math.min(Math.max(totalDays, 1), 730);
  const percent = Math.min(100, Math.max(0, Math.round((daysPassed / clampedTotal) * 100)));

  // Grid layout
  const cols = 10;
  const rows = Math.ceil(clampedTotal / cols);
  const dotSize = Math.floor(contentWidth * 0.05);
  const gap = Math.floor(dotSize * 0.5);
  const gridWidth = cols * dotSize + (cols - 1) * gap;
  const titleFontSize = Math.round(contentWidth * 0.04);
  const infoFontSize = Math.round(contentWidth * 0.028);

  // Build dot rows
  const rowsArray = [];
  for (let row = 0; row < rows; row++) {
    const dotsInRow = [];
    for (let col = 0; col < cols; col++) {
      const i = row * cols + col;
      if (i >= clampedTotal) break;

      const isPast = i < daysPassed - 1;
      const isToday = i === daysPassed - 1;

      dotsInRow.push(
        <div key={i} style={{
          width: dotSize, height: dotSize, borderRadius: "50%",
          marginRight: col < cols - 1 ? gap : 0,
          backgroundColor: isComplete ? "#78716c" : isToday ? "#f5f5f4" : isPast ? "#78716c" : "#1c1917",
        }} />
      );
    }
    rowsArray.push(
      <div key={row} style={{ display: "flex", marginBottom: row < rows - 1 ? gap : 0 }}>
        {dotsInRow}
      </div>
    );
  }

  return new ImageResponse(
    (
      <div style={{
        width: "100%", height: "100%", backgroundColor: "#000000",
        display: "flex", flexDirection: "column",
        fontFamily: "system-ui, -apple-system, sans-serif",
        position: "relative",
      }}>
        <div style={{
          position: "absolute", top: contentTop, left: contentLeft,
          width: contentWidth, height: contentHeight,
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
        }}>
          {/* Title */}
          <div style={{
            display: "flex", marginBottom: contentHeight * 0.04,
          }}>
            <span style={{
              color: "#a8a29e", fontSize: titleFontSize,
              fontWeight: 300, letterSpacing: "0.1em",
              textTransform: "uppercase" as const,
            }}>
              {decodeURIComponent(title)}
            </span>
          </div>

          {/* Dots Grid */}
          <div style={{
            display: "flex", flexDirection: "column",
            alignItems: "center", width: gridWidth,
          }}>
            {rowsArray}
          </div>

          {/* Bottom Info */}
          <div style={{
            display: "flex", alignItems: "center",
            gap: Math.round(contentWidth * 0.025),
            marginTop: contentHeight * 0.05,
          }}>
            <span style={{ color: "#78716c", fontSize: infoFontSize, fontWeight: 400 }}>
              {percent}%
            </span>
            <span style={{ color: "#44403c", fontSize: infoFontSize }}>·</span>
            <span style={{ color: "#a8a29e", fontSize: infoFontSize, fontWeight: 500 }}>
              {isComplete ? "Complete!" : `${daysLeft}d left`}
            </span>
          </div>
        </div>
      </div>
    ),
    { width, height }
  );
}
