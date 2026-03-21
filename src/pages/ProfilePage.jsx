import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useAuth } from "../hooks/userAuth";
import { getUserData, removeFromWatchlist } from "../hooks/userData";

const MiniCard = ({ item, onRemove }) => (
  <div style={styles.miniCard}>
    {item.primaryImage?.url ? (
      <img src={item.primaryImage.url} alt={item.primaryTitle} style={styles.miniImg} />
    ) : (
      <div style={styles.miniImgFallback}>🎬</div>
    )}
    <div style={styles.miniInfo}>
      <p style={styles.miniTitle}>{item.primaryTitle}</p>
      {item.watchedAt && (
        <p style={styles.miniSub}>
          {new Date(item.watchedAt).toLocaleDateString("en-IN", {
            day: "numeric", month: "short", year: "numeric"
          })}
        </p>
      )}
    </div>
    {onRemove && (
      <button onClick={() => onRemove(item.id)} style={styles.removeBtn} title="Remove">
        ✕
      </button>
    )}
  </div>
);

const Section = ({ title, children, empty }) => (
  <div style={styles.section}>
    <h2 style={styles.sectionTitle}>{title}</h2>
    {empty ? (
      <p style={styles.emptyMsg}>{empty}</p>
    ) : (
      <div style={styles.cardRow}>{children}</div>
    )}
  </div>
);

export default function ProfilePage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [watchlist, setWatchlist] = useState([]);
  const [watchHistory, setWatchHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("watchlist");

  useEffect(() => {
    if (!user) return;
    getUserData(user.uid)
      .then((data) => {
        setWatchlist(data.watchlist ?? []);
        setWatchHistory(data.watchHistory ?? []);
      })
      .finally(() => setLoading(false));
  }, [user]);

  const handleSignOut = async () => {
    await signOut(auth);
    navigate("/login");
  };

  const handleRemove = async (titleId) => {
    await removeFromWatchlist(user.uid, titleId);
    setWatchlist((prev) => prev.filter((i) => i.id !== titleId));
  };

  if (!user || loading) {
    return (
      <div style={styles.centered}>
        <div style={styles.spinner} />
      </div>
    );
  }

  const avatarLetter = (user.email?.[0] ?? "U").toUpperCase();

  return (
    <div style={styles.page}>

      {/* ── Header ── */}
      <div style={styles.header}>
        <span style={styles.logo} onClick={() => navigate("/")}>NETFLIX</span>
        <button onClick={handleSignOut} style={styles.signOutBtn}>Sign Out</button>
      </div>

      {/* ── Profile hero ── */}
      <div style={styles.hero}>
        <div style={styles.avatar}>{avatarLetter}</div>
        <div>
          <p style={styles.email}>{user.email}</p>
          <p style={styles.memberSince}>
            Member since {new Date(user.metadata.creationTime).toLocaleDateString("en-IN", {
              month: "long", year: "numeric"
            })}
          </p>
        </div>
      </div>

      {/* ── Stats row ── */}
      <div style={styles.statsRow}>
        <div style={styles.statBox}>
          <span style={styles.statNum}>{watchlist.length}</span>
          <span style={styles.statLabel}>Watchlist</span>
        </div>
        <div style={styles.statDivider} />
        <div style={styles.statBox}>
          <span style={styles.statNum}>{watchHistory.length}</span>
          <span style={styles.statLabel}>Watched</span>
        </div>
      </div>

      {/* ── Tabs ── */}
      <div style={styles.tabs}>
        {["watchlist", "history"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{ ...styles.tab, ...(activeTab === tab ? styles.tabActive : {}) }}
          >
            {tab === "watchlist" ? "My Watchlist" : "Watch History"}
          </button>
        ))}
      </div>

      {/* ── Content ── */}
      <div style={styles.content}>
        {activeTab === "watchlist" && (
          <Section
            title="My Watchlist"
            empty={watchlist.length === 0 ? "No titles in your watchlist yet." : null}
          >
            {watchlist.map((item) => (
              <MiniCard key={item.id} item={item} onRemove={handleRemove} />
            ))}
          </Section>
        )}

        {activeTab === "history" && (
          <Section
            title="Watch History"
            empty={watchHistory.length === 0 ? "You haven't watched anything yet." : null}
          >
            {watchHistory.map((item) => (
              <MiniCard key={item.id + item.watchedAt} item={item} />
            ))}
          </Section>
        )}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#141414",
    fontFamily: "'DM Sans', sans-serif",
    color: "#fff",
  },

  centered: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#141414",
  },
  spinner: {
    width: 36,
    height: 36,
    border: "3px solid rgba(255,255,255,0.15)",
    borderTopColor: "#e50914",
    borderRadius: "50%",
    animation: "spin 0.7s linear infinite",
  },

  // header
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 40px",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
  },
  logo: {
    fontSize: "24px",
    fontWeight: 700,
    color: "#e50914",
    letterSpacing: "0.1em",
    cursor: "pointer",
  },
  signOutBtn: {
    background: "transparent",
    border: "1px solid rgba(255,255,255,0.3)",
    color: "#fff",
    padding: "8px 20px",
    borderRadius: "4px",
    fontSize: "14px",
    cursor: "pointer",
    fontFamily: "'DM Sans', sans-serif",
    transition: "border-color 0.2s",
  },

  // hero
  hero: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    padding: "40px 40px 28px",
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: "50%",
    background: "#e50914",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "28px",
    fontWeight: 700,
    flexShrink: 0,
  },
  email: {
    fontSize: "20px",
    fontWeight: 600,
    marginBottom: "4px",
  },
  memberSince: {
    fontSize: "13px",
    color: "rgba(255,255,255,0.45)",
  },

  // stats
  statsRow: {
    display: "flex",
    alignItems: "center",
    gap: "0",
    padding: "0 40px 32px",
  },
  statBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "4px",
    padding: "0 28px 0 0",
  },
  statNum: {
    fontSize: "28px",
    fontWeight: 700,
    color: "#e50914",
  },
  statLabel: {
    fontSize: "12px",
    color: "rgba(255,255,255,0.45)",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
  },
  statDivider: {
    width: 1,
    height: 40,
    background: "rgba(255,255,255,0.12)",
    margin: "0 28px 0 0",
  },

  // tabs
  tabs: {
    display: "flex",
    gap: "4px",
    padding: "0 40px",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
  },
  tab: {
    background: "none",
    border: "none",
    color: "rgba(255,255,255,0.45)",
    fontSize: "14px",
    fontWeight: 500,
    fontFamily: "'DM Sans', sans-serif",
    padding: "12px 20px",
    cursor: "pointer",
    borderBottom: "2px solid transparent",
    marginBottom: "-1px",
    transition: "all 0.2s",
  },
  tabActive: {
    color: "#fff",
    borderBottomColor: "#e50914",
  },

  // content
  content: {
    padding: "32px 40px",
  },
  section: {
    marginBottom: "40px",
  },
  sectionTitle: {
    fontSize: "18px",
    fontWeight: 600,
    marginBottom: "16px",
    color: "rgba(255,255,255,0.85)",
  },
  emptyMsg: {
    color: "rgba(255,255,255,0.3)",
    fontSize: "14px",
    padding: "24px 0",
  },
  cardRow: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  // mini card
  miniCard: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: "8px",
    padding: "12px",
    transition: "background 0.2s",
  },
  miniImg: {
    width: 60,
    height: 85,
    objectFit: "cover",
    borderRadius: "4px",
    flexShrink: 0,
    backgroundColor: "#222",
  },
  miniImgFallback: {
    width: 60,
    height: 85,
    borderRadius: "4px",
    background: "#222",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "24px",
    flexShrink: 0,
  },
  miniInfo: {
    flex: 1,
    minWidth: 0,
  },
  miniTitle: {
    fontSize: "15px",
    fontWeight: 500,
    marginBottom: "4px",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  miniSub: {
    fontSize: "12px",
    color: "rgba(255,255,255,0.35)",
  },
  removeBtn: {
    background: "none",
    border: "1px solid rgba(255,255,255,0.15)",
    color: "rgba(255,255,255,0.4)",
    width: 28,
    height: 28,
    borderRadius: "50%",
    cursor: "pointer",
    fontSize: "11px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    fontFamily: "'DM Sans', sans-serif",
  },
};