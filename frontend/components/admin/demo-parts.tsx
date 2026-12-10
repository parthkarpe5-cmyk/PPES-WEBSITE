"use client"

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis } from "recharts"
import type { SampleChart, SampleTable } from "@/lib/admin-modules"

export function DemoBadge({ small }: { small?: boolean }) {
    return (
        <span
            className={`inline-flex items-center rounded-full bg-amber-100 font-semibold uppercase tracking-wide text-amber-800 ${
                small ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-xs"
            }`}
        >
            {small ? "Demo" : "Demo · Coming soon"}
        </span>
    )
}

/** Wraps sample content with a clear "sample data" ribbon. */
export function SampleBox({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div className="overflow-hidden rounded-2xl border border-dashed border-amber-300 bg-white">
            <div className="flex items-center justify-between gap-2 border-b border-dashed border-amber-300 bg-amber-50 px-4 py-2.5">
                <p className="text-sm font-semibold text-deep-blue">{title}</p>
                <span className="text-[10px] font-semibold uppercase tracking-wide text-amber-700">Sample data</span>
            </div>
            {children}
        </div>
    )
}

export function SampleTableView({ table }: { table: SampleTable }) {
    return (
        <SampleBox title={table.title}>
            <div className="overflow-x-auto">
                <table className="w-full min-w-[420px] text-left text-sm">
                    <thead>
                        <tr className="text-xs text-muted-foreground">
                            {table.columns.map((c) => (
                                <th key={c} className="px-4 py-2 font-medium">
                                    {c}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {table.rows.map((r, i) => (
                            <tr key={i}>
                                {r.map((cell, j) => (
                                    <td key={j} className={`px-4 py-2.5 ${j === 0 ? "font-medium text-deep-blue" : "text-muted-foreground"}`}>
                                        {cell}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </SampleBox>
    )
}

export function SampleChartView({ chart }: { chart: SampleChart }) {
    return (
        <SampleBox title={chart.title}>
            <div className="h-48 px-2 py-4">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chart.data}>
                        <XAxis dataKey="label" tickLine={false} axisLine={false} fontSize={12} />
                        <Tooltip cursor={{ fill: "rgba(47,168,204,0.08)" }} formatter={() => ["sample", ""]} />
                        <Bar dataKey="value" fill="#2FA8CC" radius={[6, 6, 0, 0]} isAnimationActive={false} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </SampleBox>
    )
}
