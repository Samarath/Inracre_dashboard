import styles from "../StatsDashboard.module.scss";

const ReplyAnalysisCard = () => {
  const percentage = 80;
  const totalSegments = 24;
  const activeSegments = Math.round((percentage / 100) * totalSegments);

  return (
    <div
      className={styles.widgetCard}
      style={{ display: "flex", flexDirection: "column", height: "100%" }}
    >
      <h3
        style={{
          fontSize: "1rem",
          fontWeight: 600,
          color: "var(--text-primary)",
          marginBottom: "1.5rem",
        }}
      >
        Reply Analysis
      </h3>

      {/* Custom Segmented Gauge */}
      <div
        style={{
          position: "relative",
          width: "100%",
          display: "flex",
          justifyContent: "center",
          marginBottom: "2rem",
        }}
      >
        <svg width="200" height="110" viewBox="0 0 200 110">
          {/* We generate 24 lines rotated around the center point (100, 100) */}
          {Array.from({ length: totalSegments }).map((_, index) => {
            // Calculate angle spanning from left (180deg) to right (0deg)
            const angle = 180 - index * (180 / (totalSegments - 1));
            const isActive = index < activeSegments;

            return (
              <line
                key={index}
                x1="20" // Inner radius start
                y1="100"
                x2="45" // Outer radius end
                y2="100"
                stroke={isActive ? "var(--primary-blue)" : "#E2E8F0"}
                strokeWidth="6"
                strokeLinecap="round"
                transform={`rotate(${angle} 100 100)`} // Rotates around center (100, 100)
                style={{ transition: "stroke 0.5s ease" }}
              />
            );
          })}
        </svg>

        {/* Center Text */}
        <div style={{ position: "absolute", bottom: "0", textAlign: "center" }}>
          <div
            style={{
              fontSize: "2rem",
              fontWeight: 700,
              color: "var(--text-primary)",
              lineHeight: "1",
            }}
          >
            {percentage}%
          </div>
          <div
            style={{
              fontSize: "0.75rem",
              fontWeight: 600,
              color: "var(--text-secondary)",
            }}
          >
            Discussions
          </div>
        </div>
      </div>

      {/* Legend */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.75rem",
          marginTop: "auto",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "0.75rem",
            fontWeight: 600,
            color: "var(--text-secondary)",
            borderBottom: "1px solid var(--border-color)",
            paddingBottom: "0.5rem",
          }}
        >
          <span>Status</span>
          <span>Results</span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "0.875rem",
            fontWeight: 500,
          }}
        >
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              color: "var(--text-primary)",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                backgroundColor: "#6366F1",
              }}
            ></span>{" "}
            Positive
          </span>
          <span>12%</span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "0.875rem",
            fontWeight: 500,
          }}
        >
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              color: "var(--text-primary)",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                backgroundColor: "#F59E0B",
              }}
            ></span>{" "}
            Neutral
          </span>
          <span>14%</span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "0.875rem",
            fontWeight: 500,
          }}
        >
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              color: "var(--text-primary)",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                backgroundColor: "#EF4444",
              }}
            ></span>{" "}
            Negative
          </span>
          <span>8%</span>
        </div>
      </div>
    </div>
  );
};

export default ReplyAnalysisCard;
