import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ChevronUp, Check, Upload, Info, CloudDownload } from "lucide-react";
import type { RootState } from "../../store/store";
import { setImportMethod, setStep } from "../../store/campaignWizardSlice";
import SelectionCard from "../../components/common/SelectionCard";
import Button from "../../components/common/Button";
import CsvMappingCard from "./CsvMappingCard";
import LookalikesModal from "./LookalikesModal";
import styles from "./TargetAudienceStep.module.scss";

const TargetAudienceStep = () => {
  const dispatch = useDispatch();
  const importMethod = useSelector(
    (state: RootState) => state.campaignWizard.importMethod,
  );

  const [isStep2Complete, setIsStep2Complete] = useState(false);
  const [isLookalikeModalOpen, setIsLookalikeModalOpen] = useState(false);

  const getStep2Title = () => {
    switch (importMethod) {
      case "linkedin":
        return "Paste LinkedIn Search URL";
      case "csv":
        return "Upload CSV File";
      case "webhook":
        return "Configure Webhook URL";
      default:
        return "";
    }
  };

  // Only these 3 options have a vertical line dropping down
  const hasInlineStep2 =
    importMethod === "linkedin" ||
    importMethod === "csv" ||
    importMethod === "webhook";

  // Handles the main "Next" button at the bottom of the page
  const handleMainNextClick = () => {
    if (importMethod === "lookalike") {
      setIsLookalikeModalOpen(true);
    } else {
      dispatch(setStep(2));
    }
  };

  return (
    <>
      <div className={styles.verticalTimeline}>
        {/* ----------------------------------------------------- */}
        {/* STEP 1: CHOOSE IMPORT METHOD */}
        {/* ----------------------------------------------------- */}
        <div className={styles.timelineRow}>
          <div className={styles.nodeTrack}>
            <div
              className={`${styles.circle} ${importMethod ? styles.completed : styles.active}`}
            >
              {importMethod && <Check size={10} color="#fff" strokeWidth={4} />}
            </div>

            {/* The line ONLY renders if it's LinkedIn, CSV, or Webhook */}
            {hasInlineStep2 && <div className={`${styles.line} active`} />}
          </div>

          <div className={styles.contentArea}>
            {/* FIXED: Conditionally applies the boxed border and badge when Step 2 is complete */}
            <div
              className={`${styles.sectionHeader} ${isStep2Complete ? styles.boxedHeader : ""}`}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                }}
              >
                <h3>
                  {isStep2Complete
                    ? "Upload CSV file Selected"
                    : "Choose Import Method"}
                </h3>
                {isStep2Complete && importMethod === "csv" && (
                  <span className={styles.stepBadge}>Step 1 of 2</span>
                )}
              </div>
              <ChevronUp size={20} className={styles.chevron} />
            </div>

            {!isStep2Complete && (
              <div className={styles.gridCards}>
                <SelectionCard
                  icon={
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      fill="none"
                      viewBox="0 0 18 18"
                    >
                      <path
                        stroke={
                          importMethod === "linkedin" ? "#3666EE" : "#334155"
                        }
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.125"
                        d="M5.25 7.5v5.25M8.25 9.75v3m0-3a2.25 2.25 0 1 1 4.5 0v3m-4.5-3V7.5"
                      ></path>
                      <path
                        stroke={
                          importMethod === "linkedin" ? "#3666EE" : "#334155"
                        }
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M5.256 5.25h-.007"
                      ></path>
                      <path
                        stroke={
                          importMethod === "linkedin" ? "#3666EE" : "#334155"
                        }
                        strokeLinejoin="round"
                        strokeWidth="1.125"
                        d="M1.875 9c0-3.359 0-5.038 1.043-6.082C3.962 1.875 5.641 1.875 9 1.875s5.038 0 6.082 1.043C16.125 3.962 16.125 5.641 16.125 9s0 5.038-1.043 6.082c-1.044 1.043-2.723 1.043-6.082 1.043s-5.038 0-6.082-1.043C1.875 14.038 1.875 12.359 1.875 9Z"
                      ></path>
                    </svg>
                  }
                  title="LinkedIn Search"
                  description="(Basic, Sales Nav, Post, Group or Event URL)"
                  isSelected={importMethod === "linkedin"}
                  onClick={() => {
                    dispatch(setImportMethod("linkedin"));
                    setIsStep2Complete(false);
                  }}
                />
                <SelectionCard
                  icon={
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      fill="none"
                      viewBox="0 0 18 18"
                    >
                      <path
                        stroke={importMethod === "csv" ? "#3666EE" : "#334155"}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.125"
                        d="M12 1.5v3m-6-3v3M9.75 3h-1.5c-2.828 0-4.243 0-5.121.879C2.25 4.757 2.25 6.172 2.25 9v1.5c0 2.828 0 4.243.879 5.121.878.879 2.293.879 5.121.879h1.5c2.828 0 4.243 0 5.121-.879.879-.878.879-2.293.879-5.121V9c0-2.828 0-4.243-.879-5.121C13.993 3 12.578 3 9.75 3M2.25 7.5h13.5"
                      ></path>
                    </svg>
                  }
                  title={
                    <>
                      Upload
                      <br />
                      CSV File
                    </>
                  }
                  description={
                    <span>
                      Upload LinkedIn profiles via CSV.{" "}
                      <a href="#">Download Sample</a>
                    </span>
                  }
                  isSelected={importMethod === "csv"}
                  onClick={() => {
                    dispatch(setImportMethod("csv"));
                    setIsStep2Complete(false);
                  }}
                />
                <SelectionCard
                  icon={
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      fill="none"
                      viewBox="0 0 18 18"
                    >
                      <path
                        stroke={
                          importMethod === "lookalike" ? "#3666EE" : "#334155"
                        }
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.125"
                        d="M10.5 6.375a3.75 3.75 0 1 0-7.5 0 3.75 3.75 0 0 0 7.5 0"
                      ></path>
                      <path
                        stroke={
                          importMethod === "lookalike" ? "#3666EE" : "#334155"
                        }
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.125"
                        d="M12 15.375a5.25 5.25 0 1 0-10.5 0M12.75 7.5h3.75M12.75 9.75h3.75M15 12h1.5"
                      ></path>
                    </svg>
                  }
                  title={
                    <>
                      Lookalike
                      <br />
                      Audience
                    </>
                  }
                  description="Use Lead Finder to find audience."
                  isSelected={importMethod === "lookalike"}
                  onClick={() => {
                    dispatch(setImportMethod("lookalike"));
                    setIsStep2Complete(false);
                  }}
                />
                <SelectionCard
                  icon={
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      fill="none"
                      viewBox="0 0 18 18"
                    >
                      <path
                        stroke={
                          importMethod === "webhook" ? "#3666EE" : "#334155"
                        }
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.125"
                        d="M5.25 7.5v5.25M8.25 9.75v3m0-3a2.25 2.25 0 1 1 4.5 0v3m-4.5-3V7.5"
                      ></path>
                      <path
                        stroke={
                          importMethod === "webhook" ? "#3666EE" : "#334155"
                        }
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M5.256 5.25h-.007"
                      ></path>
                      <path
                        stroke={
                          importMethod === "webhook" ? "#3666EE" : "#334155"
                        }
                        strokeLinejoin="round"
                        strokeWidth="1.125"
                        d="M1.875 9c0-3.359 0-5.038 1.043-6.082C3.962 1.875 5.641 1.875 9 1.875s5.038 0 6.082 1.043C16.125 3.962 16.125 5.641 16.125 9s0 5.038-1.043 6.082c-1.044 1.043-2.723 1.043-6.082 1.043s-5.038 0-6.082-1.043C1.875 14.038 1.875 12.359 1.875 9Z"
                      ></path>
                    </svg>
                  }
                  title={
                    <>
                      Inbound
                      <br />
                      Webhook
                    </>
                  }
                  description="Sync leads from zapier, n8n make in real time"
                  isSelected={importMethod === "webhook"}
                  onClick={() => {
                    dispatch(setImportMethod("webhook"));
                    setIsStep2Complete(false);
                  }}
                />
              </div>
            )}
          </div>
        </div>

        {/* ----------------------------------------------------- */}
        {/* STEP 2: DYNAMIC INLINE ACTION (Hidden for Lookalike) */}
        {/* ----------------------------------------------------- */}
        {hasInlineStep2 && (
          <div className={styles.timelineRow}>
            <div className={styles.nodeTrack}>
              <div
                className={`${styles.circle} ${isStep2Complete ? styles.completed : styles.active}`}
              >
                {isStep2Complete && (
                  <Check size={10} color="#fff" strokeWidth={4} />
                )}
              </div>
            </div>

            <div className={styles.contentArea}>
              {/* FIXED: Always boxed to match Figma layout */}
              <div className={`${styles.sectionHeader} ${styles.boxedHeader}`}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                  }}
                >
                  <h3>{getStep2Title()}</h3>
                  {importMethod === "csv" && (
                    <span className={styles.stepBadge}>Step 1 of 2</span>
                  )}
                </div>
                <ChevronUp size={20} className={styles.chevron} />
              </div>

              {!isStep2Complete && (
                <>
                  {importMethod === "linkedin" && (
                    <div className={styles.inputCard}>
                      <div className={styles.inputHeader}>
                        <div className={styles.headerLeft}>
                          <div className={styles.iconBox}>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="18"
                              height="18"
                              fill="none"
                              viewBox="0 0 18 18"
                            >
                              <path
                                stroke="#3666EE"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1.125"
                                d="M5.25 7.5v5.25M8.25 9.75v3m0-3a2.25 2.25 0 1 1 4.5 0v3m-4.5-3V7.5"
                              ></path>
                              <path
                                stroke="#3666EE"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1.5"
                                d="M5.256 5.25h-.007"
                              ></path>
                              <path
                                stroke="#3666EE"
                                strokeLinejoin="round"
                                strokeWidth="1.125"
                                d="M1.875 9c0-3.359 0-5.038 1.043-6.082C3.962 1.875 5.641 1.875 9 1.875s5.038 0 6.082 1.043C16.125 3.962 16.125 5.641 16.125 9s0 5.038-1.043 6.082c-1.044 1.043-2.723 1.043-6.082 1.043s-5.038 0-6.082-1.043C1.875 14.038 1.875 12.359 1.875 9Z"
                              ></path>
                            </svg>
                          </div>
                          <span>
                            Find your target audience with{" "}
                            <a href="#">LinkedIn Search</a> or{" "}
                            <a href="#">Sales Navigator</a> or{" "}
                            <a href="#">Post URL</a> or{" "}
                            <a href="#">Group URL</a>
                          </span>
                        </div>

                        <a href="#" className={styles.searchGuide}>
                          <Info size={14} /> Search Guide
                        </a>
                      </div>

                      <div className={styles.searchBar}>
                        <input
                          type="text"
                          placeholder="https://www.linkedin.com/search/results/people/?keywords="
                          style={{ flexGrow: 1 }}
                        />
                        <Button
                          onClick={() => setIsStep2Complete(true)}
                          variant="Nor"
                        >
                          Validate
                        </Button>
                      </div>

                      <div className={styles.helperRow}>
                        <span className={styles.radioIcon}></span>
                        Paste the search URL directly from Linkedin
                      </div>
                    </div>
                  )}

                  {importMethod === "csv" && (
                    <div>
                      <div
                        className={styles.uploadDropzone}
                        onClick={() => setIsStep2Complete(true)}
                      >
                        <div className={styles.uploadIcon}>
                          <Upload size={18} strokeWidth={2} />
                        </div>
                        <h4>Drag a File or click a browse</h4>
                        <p>File with up to 100 rows works best</p>
                      </div>

                      <button className={styles.downloadSampleText}>
                        <CloudDownload size={16} /> Download a sample file
                      </button>
                    </div>
                  )}

                  {importMethod === "webhook" && (
                    <div className={styles.inputWrapper}>
                      <div className={styles.helpText}>
                        <span>
                          Paste your webhook URL from Zapier or n8n below.
                        </span>
                      </div>
                      <div className={styles.searchBar}>
                        <input
                          type="text"
                          placeholder="https://hooks.zapier.com..."
                        />
                        <Button onClick={() => setIsStep2Complete(true)}>
                          Connect
                        </Button>
                      </div>
                    </div>
                  )}
                </>
              )}

              {importMethod === "csv" && isStep2Complete && (
                <CsvMappingCard onDelete={() => setIsStep2Complete(false)} />
              )}
            </div>
          </div>
        )}

        {/* Main Next Button */}
        <div className={styles.footer}>
          <Button onClick={handleMainNextClick} disabled={!importMethod}>
            Next
          </Button>
        </div>
      </div>

      {/* MODAL */}
      <LookalikesModal
        isOpen={isLookalikeModalOpen}
        onClose={() => setIsLookalikeModalOpen(false)}
        onSelect={() => {
          setIsLookalikeModalOpen(false);
          dispatch(setStep(2));
        }}
      />
    </>
  );
};

export default TargetAudienceStep;
