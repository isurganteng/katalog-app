import { useMemo } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { RiwayatHarga } from "../types";
import { formatRupiah, formatRingkas, formatTanggalPendek } from "../lib/format";

interface Point {
  tanggal: string;
  harga: number;
}

export default function PriceChart({
  riwayat,
  hargaSekarang,
}: {
  riwayat: RiwayatHarga[];
  hargaSekarang: number;
}) {
  const data = useMemo<Point[]>(() => {
    if (!riwayat.length) {
      return [{ tanggal: "Sekarang", harga: hargaSekarang }];
    }
    const points: Point[] = [
      {
        tanggal: formatTanggalPendek(riwayat[0].tanggal_perubahan),
        harga: Number(riwayat[0].harga_lama),
      },
      ...riwayat.map((r) => ({
        tanggal: formatTanggalPendek(r.tanggal_perubahan),
        harga: Number(r.harga_baru),
      })),
    ];
    return points;
  }, [riwayat, hargaSekarang]);

  const naik = data.length > 1 && data[data.length - 1].harga >= data[0].harga;

  if (!riwayat.length) {
    return (
      <div className="rounded-2xl border border-dashed border-neutral-200 bg-neutral-50 px-4 py-8 text-center">
        <p className="text-sm font-semibold text-neutral-600">
          Belum ada perubahan harga
        </p>
        <p className="mt-1 text-xs text-neutral-400">
          Harga saat ini {formatRupiah(hargaSekarang)}. Grafik akan muncul saat
          pedagang memperbarui harga.
        </p>
      </div>
    );
  }

  const min = Math.min(...data.map((d) => d.harga));
  const max = Math.max(...data.map((d) => d.harga));
  const pad = Math.max((max - min) * 0.2, max * 0.02);

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span
          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
            naik ? "bg-brand-50 text-brand-600" : "bg-green-50 text-green-600"
          }`}
        >
          {naik ? "Harga cenderung naik" : "Harga cenderung turun"}
        </span>
        <span className="text-[10px] text-neutral-400">
          {riwayat.length} perubahan tercatat
        </span>
      </div>
      <div className="h-52 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 8, left: -8, bottom: 0 }}>
            <CartesianGrid strokeDasharray="4 4" stroke="#f1f1f1" vertical={false} />
            <XAxis
              dataKey="tanggal"
              tick={{ fontSize: 10, fill: "#9ca3af" }}
              axisLine={false}
              tickLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              domain={[min - pad, max + pad]}
              tickFormatter={(v: number) => formatRingkas(v)}
              tick={{ fontSize: 10, fill: "#9ca3af" }}
              axisLine={false}
              tickLine={false}
              width={48}
            />
            <Tooltip
              formatter={(value: number) => [formatRupiah(value), "Harga"]}
              labelStyle={{ fontSize: 12, color: "#374151" }}
              contentStyle={{
                borderRadius: 12,
                border: "1px solid #fee2e2",
                boxShadow: "0 8px 24px rgba(220,38,38,0.12)",
                fontSize: 12,
              }}
            />
            <Line
              type="monotone"
              dataKey="harga"
              stroke="#dc2626"
              strokeWidth={3}
              dot={{ r: 4, fill: "#fff", stroke: "#dc2626", strokeWidth: 2 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
