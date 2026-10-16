import { useState } from "react";

function App() {
  const [saldo, setSaldo] = useState(500);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f1f5f9",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          width: "600px",
          padding: "40px",
          borderRadius: "20px",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15)",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "10px",
            marginBottom: "20px",
          }}
        >
          <span style={{ fontSize: "30px" }}>💰</span>

          <h1
            style={{
              fontSize: "28px",
              margin: 0,
            }}
          >
            Aplicativo Finanças
          </h1>
        </div>

        <h3>Saldo Atual</h3>

        <h1
          style={{
            color: "#2b16a3",
            fontSize: "56px",
          }}
        >
          R$ {saldo.toFixed(2)}
        </h1>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            marginTop: "20px",
          }}
        >
          <button
            onClick={() => setSaldo(saldo + 100)}
            style={{
              backgroundColor: "#16a34a",
              color: "white",
              border: "none",
              padding: "12px 24px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            + R$100
          </button>

          <button
            onClick={() => setSaldo(saldo - 100)}
            style={{
              backgroundColor: "#dc2626",
              color: "white",
              border: "none",
              padding: "12px 24px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            - R$100
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;