import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";
import { PHONE_CONFIGS } from "@/lib/device-configs";
import { getUserById, getStudyLogs } from "@/lib/db";
import { createSupabaseServer } from "@/lib/supabase";

// Use Node.js runtime for file system access and database operations
// (removed edge runtime)

function getStudyColor(hours: number): string {
  if (hours >= 7) return "#39d353"; // bright green
  if (hours >= 5) return "#26a641"; // medium-bright green
  if (hours >= 3) return "#1a7f37"; // medium green (brighter than before)
  if (hours >= 1) return "#116329"; // dim green (brighter than before, visible on black)
  return "#78716c"; // stone-500 - same as default past dot (no study = normal past color)
}

function isValidBackgroundUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:') return false;
    const h = parsed.hostname.toLowerCase();
    // Block loopback
    if (h === 'localhost' || h === '127.0.0.1' || h === '0.0.0.0' || h === '[::1]' || h === '::1') return false;
    // Block private IPv4 ranges
    if (h.startsWith('10.') || h.startsWith('192.168.')) return false;
    if (/^172\.(1[6-9]|2\d|3[01])\./.test(h)) return false;
    // Block link-local and cloud metadata
    if (h.startsWith('169.254.')) return false;
    if (h.startsWith('fd') || h.startsWith('fe80')) return false;
    // Block cloud metadata endpoints
    if (h === 'metadata.google.internal') return false;
    // Must have a dot (no bare hostnames)
    if (!h.includes('.')) return false;
    return true;
  } catch {
    return false;
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  // Parameters
  const style = searchParams.get("style") || "days";
  const model = searchParams.get("model") || "iphone-15";
  const token = searchParams.get("token");
  const backgroundUrl = searchParams.get("backgroundUrl");
  const validBgUrl = backgroundUrl && isValidBackgroundUrl(backgroundUrl) ? backgroundUrl : null;
  const showHours = searchParams.get("showHours") === "true";

  // Get study data if authenticated
  let studyLogs: Record<string, number> = {};

  // Try Supabase session first, then token param as user ID fallback
  try {
    let userId: string | null = null;

    const supabase = await createSupabaseServer();
    const { data: { user: sessionUser } } = await supabase.auth.getUser();
    if (sessionUser) {
      userId = sessionUser.id;
    } else if (token) {
      // Token param: treat as user ID for automation
      const profile = await getUserById(token);
      if (profile) {
        userId = profile.id;
      }
    }

    if (userId) {
      const year = new Date().getFullYear();
      studyLogs = await getStudyLogs(userId, `${year}-01-01`, `${year}-12-31`);
    }
  } catch (error) {
    // Ignore auth errors, just render without study data
    console.error("Auth error:", error);
  }

  const config = PHONE_CONFIGS[model] || PHONE_CONFIGS["iphone-15"];
  const { width, height, safeArea } = config;

  // Safe area calculation
  const contentTop = height * safeArea.top;
  const contentBottom = height * safeArea.bottom;
  const contentHeight = height - contentTop - contentBottom;
  const contentLeft = width * safeArea.left;
  const contentRight = width * safeArea.right;
  const contentWidth = width - contentLeft - contentRight;

  // Today's date calculation
  const today = new Date();
  const year = today.getFullYear();
  const isLeapYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  const totalDaysInYear = isLeapYear ? 366 : 365;
  const startOfYear = new Date(year, 0, 1);
  const dayOfYear =
    Math.floor(
      (today.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24)
    ) + 1;
  const daysLeft = totalDaysInYear - dayOfYear;
  const percent = Math.round((dayOfYear / totalDaysInYear) * 100);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#000000",
          display: "flex",
          flexDirection: "column",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
        }}
      >
        {/* Background image if provided */}
        {validBgUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={validBgUrl}
            alt=""
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        )}

        {/* Content Area - below clock, above bottom buttons */}
        <div
          style={{
            position: "absolute",
            top: contentTop,
            left: contentLeft,
            width: contentWidth,
            height: contentHeight,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {style === "days" && (
            <DaysLayout
              dayOfYear={dayOfYear}
              totalDaysInYear={totalDaysInYear}
              contentWidth={contentWidth}
              contentHeight={contentHeight}
              studyLogs={studyLogs}
              showHours={showHours}
            />
          )}
          {style === "months" && (
            <MonthsLayout
              dayOfYear={dayOfYear}
              isLeapYear={isLeapYear}
              contentWidth={contentWidth}
              contentHeight={contentHeight}
              studyLogs={studyLogs}
              showHours={showHours}
            />
          )}
          {style === "quarters" && (
            <QuartersLayout
              dayOfYear={dayOfYear}
              totalDaysInYear={totalDaysInYear}
              contentWidth={contentWidth}
              contentHeight={contentHeight}
              studyLogs={studyLogs}
              showHours={showHours}
            />
          )}

          {/* Bottom Info */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: Math.round(contentWidth * 0.025),
              marginTop: contentHeight * 0.05,
            }}
          >
            <span
              style={{
                color: "#78716c", // stone-500
                fontSize: Math.round(contentWidth * 0.028),
                fontWeight: 400,
              }}
            >
              {percent}%
            </span>
            <span
              style={{
                color: "#44403c", // stone-700
                fontSize: Math.round(contentWidth * 0.028),
              }}
            >
              ·
            </span>
            <span
              style={{
                color: "#a8a29e", // stone-400
                fontSize: Math.round(contentWidth * 0.028),
                fontWeight: 500,
              }}
            >
              {daysLeft}d left
            </span>
          </div>
        </div>
      </div>
    ),
    {
      width,
      height,
    }
  );
}

// Days layout - 365/366 days full grid
function DaysLayout({
  dayOfYear,
  totalDaysInYear,
  contentWidth,
  studyLogs,
  showHours,
}: {
  dayOfYear: number;
  totalDaysInYear: number;
  contentWidth: number;
  contentHeight: number;
  studyLogs: Record<string, number>;
  showHours: boolean;
}) {
  // 15 column grid
  const cols = 15;
  const rows = Math.ceil(totalDaysInYear / cols);

  // dot size and gap
  const baseDotSize = Math.floor(contentWidth * 0.038);
  const dotSize = baseDotSize;
  const gap = Math.floor(baseDotSize * 0.5);

  // total grid size (for precise centering)
  const gridWidth = cols * dotSize + (cols - 1) * gap;

  // Get date string for a given day index (0-based)
  const getDateString = (dayIndex: number) => {
    const year = new Date().getFullYear();
    const date = new Date(year, 0, dayIndex + 1);
    return date.toISOString().split('T')[0];
  };

  // Render by row
  const rowsArray = [];
  for (let row = 0; row < rows; row++) {
    const dotsInRow = [];
    for (let col = 0; col < cols; col++) {
      const i = row * cols + col;
      if (i >= totalDaysInYear) break;

      const isPast = i < dayOfYear - 1;
      const isToday = i === dayOfYear - 1;
      const dateString = getDateString(i);
      const hours = studyLogs[dateString] || 0;

      // Determine color
      let bgColor;
      if (isToday) {
        bgColor = "#f5f5f4"; // stone-100 (today)
      } else if (isPast) {
        bgColor = showHours ? getStudyColor(hours) : "#78716c"; // stone-500 (default past)
      } else {
        bgColor = "#1c1917"; // stone-900 (future)
      }

      dotsInRow.push(
        <div
          key={i}
          style={{
            width: dotSize,
            height: dotSize,
            borderRadius: "50%",
            marginRight: col < cols - 1 ? gap : 0,
            backgroundColor: bgColor,
          }}
        />
      );
    }
    rowsArray.push(
      <div
        key={row}
        style={{
          display: "flex",
          marginBottom: row < rows - 1 ? gap : 0,
        }}
      >
        {dotsInRow}
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: gridWidth,
      }}
    >
      {rowsArray}
    </div>
  );
}

// Months layout - 12 months grid (3x4)
function MonthsLayout({
  dayOfYear,
  isLeapYear,
  contentWidth,
  contentHeight,
  studyLogs,
  showHours,
}: {
  dayOfYear: number;
  isLeapYear: boolean;
  contentWidth: number;
  contentHeight: number;
  studyLogs: Record<string, number>;
  showHours: boolean;
}) {
  const months = [
    { name: "Jan", days: 31, start: 0 },
    { name: "Feb", days: isLeapYear ? 29 : 28, start: 31 },
    { name: "Mar", days: 31, start: isLeapYear ? 60 : 59 },
    { name: "Apr", days: 30, start: isLeapYear ? 91 : 90 },
    { name: "May", days: 31, start: isLeapYear ? 121 : 120 },
    { name: "Jun", days: 30, start: isLeapYear ? 152 : 151 },
    { name: "Jul", days: 31, start: isLeapYear ? 182 : 181 },
    { name: "Aug", days: 31, start: isLeapYear ? 213 : 212 },
    { name: "Sep", days: 30, start: isLeapYear ? 244 : 243 },
    { name: "Oct", days: 31, start: isLeapYear ? 274 : 273 },
    { name: "Nov", days: 30, start: isLeapYear ? 305 : 304 },
    { name: "Dec", days: 31, start: isLeapYear ? 335 : 334 },
  ];

  // 3 cols 4 rows layout
  const cols = 3;
  const rows = 4;

  // gaps
  const monthGapX = Math.floor(contentWidth * 0.08);
  const monthGapY = Math.floor(contentHeight * 0.045);

  // month box size
  const monthWidth = Math.floor((contentWidth * 0.85 - monthGapX * (cols - 1)) / cols);

  // dot size (7 cols basis)
  const dotsPerRow = 7;
  const dotGap = Math.floor(monthWidth * 0.05);
  const baseDotSize = Math.floor((monthWidth - dotGap * (dotsPerRow - 1)) / dotsPerRow);
  const dotSize = baseDotSize;
  const fontSize = Math.floor(contentWidth * 0.022);

  // total size
  const gridWidth = monthWidth * cols + monthGapX * (cols - 1);

  // Get date string for a given day number (1-based, 1-365)
  const getDateString = (dayNum: number) => {
    const year = new Date().getFullYear();
    const date = new Date(year, 0, dayNum);
    return date.toISOString().split('T')[0];
  };

  // Render by row (4 rows)
  const monthRows = [];
  for (let row = 0; row < rows; row++) {
    const monthsInRow = [];
    for (let col = 0; col < cols; col++) {
      const monthIndex = row * cols + col;
      const month = months[monthIndex];

      // Month internal dot rows
      const dotRows = [];
      const monthDotRows = Math.ceil(month.days / dotsPerRow);
      for (let dotRow = 0; dotRow < monthDotRows; dotRow++) {
        const dots = [];
        for (let dotCol = 0; dotCol < dotsPerRow; dotCol++) {
          const dayIndex = dotRow * dotsPerRow + dotCol;
          if (dayIndex >= month.days) break;

          const dayNum = month.start + dayIndex + 1;
          const isPast = dayNum < dayOfYear;
          const isToday = dayNum === dayOfYear;
          const dateString = getDateString(dayNum);
          const hours = studyLogs[dateString] || 0;

          // Determine color
          let bgColor;
          if (isToday) {
            bgColor = "#f5f5f4"; // stone-100 (today)
          } else if (isPast) {
            bgColor = showHours ? getStudyColor(hours) : "#78716c"; // stone-500 (default past)
          } else {
            bgColor = "#1c1917"; // stone-900 (future)
          }

          dots.push(
            <div
              key={dayIndex}
              style={{
                width: dotSize,
                height: dotSize,
                borderRadius: "50%",
                marginRight: dotCol < dotsPerRow - 1 ? dotGap : 0,
                backgroundColor: bgColor,
              }}
            />
          );
        }
        dotRows.push(
          <div
            key={dotRow}
            style={{
              display: "flex",
              marginBottom: dotRow < monthDotRows - 1 ? dotGap : 0,
            }}
          >
            {dots}
          </div>
        );
      }

      monthsInRow.push(
        <div
          key={month.name}
          style={{
            display: "flex",
            flexDirection: "column",
            width: monthWidth,
            marginRight: col < cols - 1 ? monthGapX : 0,
          }}
        >
          <span
            style={{
              color: "#57534e",
              fontSize: fontSize,
              marginBottom: Math.floor(dotSize * 0.7),
              fontWeight: 500,
              letterSpacing: "0.05em",
            }}
          >
            {month.name}
          </span>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {dotRows}
          </div>
        </div>
      );
    }

    monthRows.push(
      <div
        key={row}
        style={{
          display: "flex",
          marginBottom: row < rows - 1 ? monthGapY : 0,
        }}
      >
        {monthsInRow}
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: gridWidth,
      }}
    >
      {monthRows}
    </div>
  );
}

// Quarters layout - Q1~Q4 (2x2)
function QuartersLayout({
  dayOfYear,
  totalDaysInYear,
  contentWidth,
  contentHeight,
  studyLogs,
  showHours,
}: {
  dayOfYear: number;
  totalDaysInYear: number;
  contentWidth: number;
  contentHeight: number;
  studyLogs: Record<string, number>;
  showHours: boolean;
}) {
  const isLeapYear = totalDaysInYear === 366;
  const quarters = [
    { name: "Q1", start: 0, days: isLeapYear ? 91 : 90 },
    { name: "Q2", start: isLeapYear ? 91 : 90, days: 91 },
    { name: "Q3", start: isLeapYear ? 182 : 181, days: 92 },
    { name: "Q4", start: isLeapYear ? 274 : 273, days: isLeapYear ? 92 : 92 },
  ];

  // 2x2 layout
  const cols = 2;
  const rows = 2;

  // gaps (generous)
  const quarterGapX = Math.floor(contentWidth * 0.12);
  const quarterGapY = Math.floor(contentHeight * 0.1);

  // quarter box size
  const quarterWidth = Math.floor((contentWidth * 0.78 - quarterGapX) / 2);

  // dot size (10 cols basis)
  const dotsPerRow = 10;
  const dotGap = Math.floor(quarterWidth * 0.04);
  const baseDotSize = Math.floor((quarterWidth - dotGap * (dotsPerRow - 1)) / dotsPerRow);
  const dotSize = showHours ? Math.floor(baseDotSize * 1.3) : baseDotSize;
  const fontSize = Math.floor(contentWidth * 0.026);

  // total size
  const gridWidth = quarterWidth * cols + quarterGapX;

  // Get date string for a given day number (1-based, 1-365)
  const getDateString = (dayNum: number) => {
    const year = new Date().getFullYear();
    const date = new Date(year, 0, dayNum);
    return date.toISOString().split('T')[0];
  };

  // Render by row (2 rows)
  const quarterRows = [];
  for (let row = 0; row < rows; row++) {
    const quartersInRow = [];
    for (let col = 0; col < cols; col++) {
      const qIndex = row * cols + col;
      const q = quarters[qIndex];

      // Quarter internal dot rows
      const dotRows = [];
      const qDotRows = Math.ceil(q.days / dotsPerRow);
      for (let dotRow = 0; dotRow < qDotRows; dotRow++) {
        const dots = [];
        for (let dotCol = 0; dotCol < dotsPerRow; dotCol++) {
          const dayIndex = dotRow * dotsPerRow + dotCol;
          if (dayIndex >= q.days) break;

          const dayNum = q.start + dayIndex + 1;
          const isPast = dayNum < dayOfYear;
          const isToday = dayNum === dayOfYear;
          const dateString = getDateString(dayNum);
          const hours = studyLogs[dateString] || 0;

          // Determine color
          let bgColor;
          if (isToday) {
            bgColor = "#f5f5f4"; // stone-100 (today)
          } else if (isPast) {
            bgColor = showHours ? getStudyColor(hours) : "#78716c"; // stone-500 (default past)
          } else {
            bgColor = "#1c1917"; // stone-900 (future)
          }

          dots.push(
            <div
              key={dayIndex}
              style={{
                width: dotSize,
                height: dotSize,
                borderRadius: "50%",
                marginRight: dotCol < dotsPerRow - 1 ? dotGap : 0,
                backgroundColor: bgColor,
              }}
            />
          );
        }
        dotRows.push(
          <div
            key={dotRow}
            style={{
              display: "flex",
              marginBottom: dotRow < qDotRows - 1 ? dotGap : 0,
            }}
          >
            {dots}
          </div>
        );
      }

      quartersInRow.push(
        <div
          key={q.name}
          style={{
            display: "flex",
            flexDirection: "column",
            width: quarterWidth,
            marginRight: col < cols - 1 ? quarterGapX : 0,
          }}
        >
          <span
            style={{
              color: "#57534e",
              fontSize: fontSize,
              marginBottom: Math.floor(dotSize * 0.8),
              fontWeight: 500,
              letterSpacing: "0.05em",
            }}
          >
            {q.name}
          </span>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {dotRows}
          </div>
        </div>
      );
    }

    quarterRows.push(
      <div
        key={row}
        style={{
          display: "flex",
          marginBottom: row < rows - 1 ? quarterGapY : 0,
        }}
      >
        {quartersInRow}
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: gridWidth,
      }}
    >
      {quarterRows}
    </div>
  );
}
