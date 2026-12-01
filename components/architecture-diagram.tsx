import type { ArchitectureFlow } from "@/lib/content/types"

const boxHeight = 46
const spacing = 20
const width = 288

export function ArchitectureDiagram({ flows }: { flows: readonly ArchitectureFlow[] }) {
  return (
    <div className="architecture-grid">
      {flows.map(({ label, steps }) => (
        <figure className="architecture-flow" key={label}>
          <figcaption>{label}</figcaption>
          <svg
            viewBox={`0 0 ${width} ${steps.length * (boxHeight + spacing) - spacing}`}
            role="img"
            aria-label={`${label}: ${steps.join(" → ")}`}
          >
            {steps.map((step, index) => (
              <g key={step} transform={`translate(0 ${index * (boxHeight + spacing)})`}>
                <rect x="1" y="1" width={width - 2} height={boxHeight - 2} rx="8" />
                <text x={width / 2} y={boxHeight / 2} dominantBaseline="middle" textAnchor="middle">{step}</text>
                {index < steps.length - 1 && (
                  <path d="M144 47v16m-4-4 4 4 4-4" fill="none" />
                )}
              </g>
            ))}
          </svg>
        </figure>
      ))}
    </div>
  )
}
