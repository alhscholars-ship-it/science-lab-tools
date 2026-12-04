"use client";

type PrintWorksheetButtonProps = {
  label?: string;
};

export function PrintWorksheetButton({
  label = "Print Worksheet",
}: PrintWorksheetButtonProps) {
  return (
    <button
      type="button"
      className="no-print"
      onClick={() => window.print()}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.5rem",
        padding: "0.6rem 1.1rem",
        borderRadius: "0.5rem",
        border: "1px solid currentColor",
        fontWeight: 600,
        cursor: "pointer",
        marginTop: "0.75rem",
      }}
    >
      <span aria-hidden="true">🖨</span>
      <span>{label}</span>
    </button>
  );
}
