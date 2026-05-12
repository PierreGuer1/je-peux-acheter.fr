type Row = {
  label: string;
  value: string;
  bold?: boolean;
  muted?: boolean;
};

export default function DetailTable({ rows }: { rows: Row[] }) {
  return (
    <div
      className="bg-white border-[1.5px] border-card-border rounded-[14px] overflow-hidden"
      style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}
    >
      <table className="w-full text-sm">
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              className={i < rows.length - 1 ? "border-b border-card-border" : ""}
            >
              <td
                className={`px-5 py-3 ${
                  row.bold
                    ? "font-semibold text-text-main"
                    : row.muted
                    ? "text-text-disabled"
                    : "text-text-secondary"
                }`}
              >
                {row.label}
              </td>
              <td
                className={`px-5 py-3 text-right ${
                  row.bold
                    ? "font-semibold text-text-main"
                    : row.muted
                    ? "text-text-disabled"
                    : "text-text-main"
                }`}
              >
                {row.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
