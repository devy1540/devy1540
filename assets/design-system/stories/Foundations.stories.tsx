import type { Meta } from "@storybook/react-vite"

export default { title: "Foundations", id: "cg-foundations" } satisfies Meta

const colors = [
  ["background", "배경"], ["foreground", "본문"],
  ["primary", "시그니처"], ["primary-foreground", "강조 배경 위의 글자"],
  ["muted", "보조 배경"], ["muted-foreground", "날짜와 메타 정보"], ["border", "구분선"],
]

export function Color() {
  return <>
    <h1>색상</h1>
    <ul className="colors">
      {colors.map(([name, label]) => (
        <li key={name}>
          <span aria-hidden style={{ background: "var(--cg-" + name + ")" }} />
          <div>{label}<code>--cg-{name}</code></div>
        </li>
      ))}
    </ul>
  </>
}

export function Typography() {
  return <>
    <h1>타이포그래피</h1>
    <p>Pretendard · 본문 줄 높이 1.5</p>
    {[400, 500, 600].map(weight => (
      <div className="sample" key={weight}>
        <code>{weight}</code>
        <span style={{ fontWeight: weight }}>글의 구조를 먼저 보여줍니다. Aa 0123</span>
      </div>
    ))}
    <p>문장에서는 <strong>핵심 판단과 수치</strong>만 짧게 강조합니다.</p>
  </>
}

export function Spacing() {
  return <>
    <h1>간격</h1>
    <p>4px 단위를 기준으로 의미가 가까울수록 간격을 좁힙니다.</p>
    {[1, 2, 3, 4, 5, 6, 8, 10].map(step => (
      <div className="sample space" key={step}>
        <code>{step * 4}px</code>
        <span style={{ width: "calc(" + step + " * var(--cg-unit))" }} />
        <code>× {step}</code>
      </div>
    ))}
  </>
}
