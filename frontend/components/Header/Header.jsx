import { Bell } from "lucide-react";

function Header() {
  return (
    <header
      style={{
        width: "100%",
        minHeight: "88px",
        padding: "16px 28px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "nowrap",
        gap: "20px",
        backgroundColor: "#FFFFFF",
        borderBottom: "1px solid #59C749"
      }}
    >
      <div style={{ flex: "1 1 auto", minWidth: 0 }}>
        <h2 style={{
          margin: 0,
          color: "#000000",
          fontSize: "20px",
          fontWeight: 700,
          whiteSpace: "nowrap"
        }}>
          Employee Dashboard
        </h2>
      </div>

      <div style={{
        display: "flex",
        flex: "0 0 auto",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "flex-end",
        gap: "15px"
      }}>
        <input
          type="text"
          placeholder="Search applications..."
          aria-label="Search applications"
          style={{
            width: "250px",
            height: "48px",
            padding: "10px 14px",
            boxSizing: "border-box",
            border: "1px solid #59C749",
            borderRadius: "9px",
            backgroundColor: "#FFFDF1",
            color: "#000000",
            fontSize: "14px"
          }}
        />

        <button
          type="button"
          aria-label="Notifications"
          style={{
            width: "48px",
            height: "48px",
            flex: "0 0 48px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#59C749",
            color: "#000000",
            border: "none",
            borderRadius: "9px",
            cursor: "pointer"
          }}
        >
          <Bell size={20} />
        </button>

        <div style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: "10px",
          whiteSpace: "nowrap"
        }}>
          <div style={{
            width: "44px",
            height: "44px",
            flex: "0 0 44px",
            borderRadius: "50%",
            backgroundColor: "#59C749",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#000000",
            fontWeight: 700
          }}>
            E
          </div>

          <div>
            <h4 style={{
              margin: 0,
              color: "#000000",
              fontSize: "15px"
            }}>
              Employee
            </h4>
            <p style={{
              margin: "4px 0 0",
              color: "#000000",
              opacity: 0.7,
              fontSize: "12px"
            }}>
              Administrator
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
