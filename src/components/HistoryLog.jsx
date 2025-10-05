import React from "react";

export default function HistoryLog({ history }) {
  if (!history || history.length === 0) {
    return <p className="history-log">Історія порожня</p>;
  }

  return (
    <ul className="history-log">
      {history.map((entry, i) => (
        <li key={i}>{entry}</li>
      ))}
    </ul>
  );
}
