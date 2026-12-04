import Accordion from "./Accordion";

const LAYERS = [
  "Fuzzification",
  "Firing Strength",
  "Normalization",
  "Consequent",
  "Output",
];

const HEADERS = [
  "Aturan (Rule)",
  "Firing Strength Relatif (w*)",
  "Normalized Firing (w̄)",
  "Output Konsekuen (f)",
  "Kontribusi (w̄ × f)",
];

function formatNumber(value) {
  const number = Number(value);

  if (!Number.isFinite(number)) return "—";

  if (number !== 0 && Math.abs(number) < 0.0001) {
    return number.toExponential(2);
  }

  return number.toFixed(4);
}

export default function AnfisSection({ result }) {
  const rows = Array.isArray(result?.rows) ? result.rows : [];

  return (
    <Accordion
      id="section-anfis-title"
      icon="account_tree"
      title="Hasil Inferensi ANFIS"
      subtitle="Perhitungan aktual keenam aturan fuzzy menggunakan parameter model"
    >
      <div className="bg-soft-pale-blue border border-primary-tint rounded-md p-gutter-md">
        <span className="font-body text-label-sm text-primary-dark block mb-gutter-sm">
          Arsitektur 5 Lapisan ANFIS
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-gutter-sm">
          {LAYERS.map((name, index) => {
            const last = index === LAYERS.length - 1;

            return (
              <div
                key={name}
                className={`bg-surface border rounded p-3 text-center ${
                  last ? "border-dusty-pastel-red" : "border-outline-variant"
                }`}
              >
                <span
                  className={`font-mono text-label-sm block ${
                    last ? "text-dusty-pastel-red-dark" : "text-primary-dark"
                  }`}
                >
                  Layer {index + 1}
                </span>

                <span className="font-body text-label-lg text-on-surface">
                  {name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <div className="w-full min-w-[820px] overflow-hidden rounded-md border border-outline-variant bg-surface">
          <table className="w-full border-collapse text-left">
            <thead className="bg-soft-pale-blue border-b border-outline-variant">
              <tr>
                {HEADERS.map((header) => (
                  <th
                    key={header}
                    scope="col"
                    className="px-gutter-md py-3 font-body text-label-lg text-primary-dark"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-outline-variant">
              {rows.map((row) => {
                const tone = row.dominant
                  ? "text-primary-dark"
                  : "text-on-surface";

                return (
                  <tr
                    key={row.rule}
                    className={
                      row.dominant
                        ? "bg-soft-pale-blue"
                        : "hover:bg-soft-pale-blue transition-colors duration-state-change ease-state-change"
                    }
                  >
                    <td
                      className={`px-gutter-md py-3 font-body text-label-lg ${tone}`}
                    >
                      Rule {row.rule}
                      {row.dominant ? " (Dominan)" : ""}
                    </td>

                    <td
                      className={`px-gutter-md py-3 font-mono text-mono-md tabular-nums ${tone}`}
                    >
                      {formatNumber(row.relativeFiring)}
                    </td>

                    <td
                      className={`px-gutter-md py-3 font-mono text-mono-md tabular-nums ${tone}`}
                    >
                      {formatNumber(row.normalizedFiring)}
                    </td>

                    <td className="px-gutter-md py-3 font-mono text-mono-md tabular-nums text-on-surface">
                      {formatNumber(row.ruleOutput)}
                    </td>

                    <td className="px-gutter-md py-3 font-mono text-mono-md tabular-nums text-primary-dark">
                      {formatNumber(row.contribution)}
                    </td>
                  </tr>
                );
              })}
            </tbody>

            <tfoot className="bg-soft-pale-blue border-t border-outline-variant">
              <tr>
                <td
                  colSpan={4}
                  className="px-gutter-md py-3 font-body text-label-lg text-primary-dark"
                >
                  Output akhir ANFIS (Σ kontribusi)
                </td>

                <td className="px-gutter-md py-3 font-mono text-mono-md font-bold tabular-nums text-dusty-pastel-red-dark">
                  {formatNumber(result?.score)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      <div className="bg-surface-card border border-outline-variant rounded-md p-gutter-md">
        <p className="font-body text-body-md text-on-surface">
          Normalized firing strength merupakan bobot setiap aturan dengan total bobot sebesar 1. Output akhir diperoleh dari penjumlahan hasil perkalian bobot dan output konsekuen setiap aturan.
        </p>
      </div>

      {rows.length === 0 && (
        <p className="text-body-md text-dusty-pastel-red-dark">
          Data inferensi ANFIS belum tersedia. Periksa kembali fungsi prediksi.
        </p>
      )}
    </Accordion>
  );
}
