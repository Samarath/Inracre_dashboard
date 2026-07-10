import {
  Check,
  Trash2,
  Search,
  List,
  User,
  AlignLeft,
  Calendar,
} from "lucide-react";
import styles from "./CsvMappingCard.module.scss";

// Static Data
const staticMappedFields = [
  {
    contact: "Full name",
    csv: "Full name",
    count: 35,
    icon: <User size={16} />,
  },
  {
    contact: "First name",
    csv: "First name",
    count: 3,
    icon: <User size={16} />,
  },
  {
    contact: "Last name",
    csv: "Last name",
    count: 12,
    icon: <User size={16} />,
  },
  {
    contact: "Company Name",
    csv: "Company Name",
    count: 36,
    icon: <AlignLeft size={16} />,
  },
  {
    contact: "Position",
    csv: "Position",
    count: 25,
    icon: <AlignLeft size={16} />,
  },
  {
    contact: "Headline",
    csv: "Headline",
    count: 25,
    icon: <Calendar size={16} />,
  },
];

const staticUnmappedFields = [
  { name: "Location (9)", count: 3 },
  { name: "Industry (3)", count: 3 },
  { name: "Notes (9)", count: 9 },
];

interface CsvMappingCardProps {
  onDelete: () => void; // Function to handle removing the uploaded file
}

const CsvMappingCard = ({ onDelete }: CsvMappingCardProps) => {
  return (
    <div className={styles.mappingCard}>
      <div className={styles.mappingHeader}>
        <div>
          <h2>Map Properties</h2>
          <div className={styles.checkText}>
            <Check size={16} /> Make sure file includes contact name and phone
            number
          </div>
        </div>
        <Trash2 size={18} className={styles.trashIcon} onClick={onDelete} />
      </div>

      <div className={styles.mappingLayout}>
        {/* Left Side: Mapped Fields */}
        <div className={styles.mappedSection}>
          <div className={styles.columnHeaders}>
            <div>Contact Field</div>
            <div>CSV Column</div>
          </div>

          {staticMappedFields.map((field, idx) => (
            <div key={idx} className={styles.mappingRow}>
              {/* Green Target Field Pill */}
              <div className={`${styles.fieldPill} ${styles.isGreen}`}>
                <div className={styles.leftGroup}>
                  <List size={16} className={styles.icon} />
                  <span>{field.contact}</span>
                </div>
              </div>

              {/* Mapped CSV Source Pill */}
              <div className={`${styles.fieldPill} ${styles.isMiddle}`}>
                <div className={styles.leftGroup}>
                  {field.icon}
                  <span>{field.csv}</span>
                </div>
                <span>({field.count})</span>
              </div>
            </div>
          ))}
        </div>

        {/* Right Side: Unmapped Fields */}
        <div className={styles.unmappedSection}>
          <h4>Unmapped Works</h4>

          <div className={styles.searchBar}>
            <Search size={14} color="var(--text-secondary)" />
            <input type="text" placeholder="Search" />
          </div>

          <div className={styles.unmappedList}>
            {staticUnmappedFields.map((field, idx) => (
              <div
                key={idx}
                className={`${styles.fieldPill} ${styles.isRight}`}
              >
                <div className={styles.leftGroup}>
                  <List size={16} className={styles.icon} />
                  <span>{field.name}</span>
                </div>
                <span>({field.count})</span>
              </div>
            ))}
          </div>

          <a className={styles.clearLink}>Clear All Matched</a>
        </div>
      </div>
    </div>
  );
};

export default CsvMappingCard;
