import { useState } from "react";
import { X, List as ListIcon, Check } from "lucide-react";
import Button from "../../components/common/Button";
import styles from "./LookalikesModal.module.scss";

interface LookalikesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (listId: number) => void;
}

const initialLists = [
  { id: 1, name: "Founder", count: "1000+ Users in the List" },
  { id: 2, name: "Tech Profiles", count: "1000+ Users in the List" },
];

const LookalikesModal = ({
  isOpen,
  onClose,
  onSelect,
}: LookalikesModalProps) => {
  const [selectedId, setSelectedId] = useState<number | null>(1);

  // Initialize as EMPTY to show the "You don't have any leads" state first
  const [lists, setLists] = useState<typeof initialLists>([]);

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.header}>
          <h2>Lookalikes</h2>
          <p>Select a lookalike list for this campaign</p>
          <button className={styles.closeBtn} onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        {lists.length === 0 ? (
          /* --- FLOW 1: EMPTY STATE (NO FOOTER) --- */
          <div className={styles.emptyStateBody}>
            <h3>You don't have any leads</h3>
            <p>Create a lead list to start running campaigns</p>
            <Button onClick={() => setLists(initialLists)}>
              Create a List
            </Button>
          </div>
        ) : (
          /* --- FLOW 2: LIST SELECTION (WITH FOOTER) --- */
          <>
            <div className={styles.modalBody}>
              <div>
                {lists.map((list) => (
                  <div
                    key={list.id}
                    className={`${styles.listOption} ${selectedId === list.id ? styles.selected : ""}`}
                    onClick={() => setSelectedId(list.id)}
                  >
                    <div className={styles.leftContent}>
                      <ListIcon size={20} className={styles.icon} />
                      <span className={styles.title}>{list.name}</span>
                      <span className={styles.count}>({list.count})</span>
                    </div>

                    {/* Checkbox ONLY renders when selected */}
                    <div className={styles.checkboxWrapper}>
                      {selectedId === list.id && (
                        <div className={styles.checkbox}>
                          <Check size={12} strokeWidth={3} />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Temporarily wired to clear the list to test the Empty State! */}
              <button className={styles.addNew} onClick={() => setLists([])}>
                Add New
              </button>
            </div>

            {/* Footer renders ONLY when lists exist */}
            <div className={styles.footer}>
              <button className={styles.btnCancel} onClick={onClose}>
                Cancel
              </button>
              <Button
                onClick={() => {
                  if (selectedId) onSelect(selectedId);
                }}
                disabled={!selectedId}
                style={{ padding: "10px 24px" }}
              >
                Select List
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default LookalikesModal;
