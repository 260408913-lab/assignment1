export default function Card({ children }) {
  return (
    <div
      style={{
        border: "1px solid #cbd5e1",
        borderRadius: "8px",
        padding: "12px 16px",
        margin: "10px 0",
        backgroundColor: "#ffffff",
      }}
    >
      {children}
    </div>
  );
}