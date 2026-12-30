import type { Meta } from "@storybook/react-vite"
import signature from "../assets/signature.svg"
import marker from "../assets/content-marker.svg"

export default { title: "Identity", id: "cg-identity" } satisfies Meta

export function Markers() {
  return <>
    <h1>시그니처와 마커</h1>
    <div className="symbols">
      <figure>
        <span aria-hidden className="symbol large" />
        <figcaption>시그니처 · 섹션 제목 <code>12px</code></figcaption>
      </figure>
      <figure>
        <span aria-hidden className="symbol content large" />
        <figcaption>콘텐츠 그룹 <code>8px</code></figcaption>
      </figure>
    </div>
    <h2><span aria-hidden className="symbol" />주요 프로젝트</h2>
    <div className="divider" />
    <h3><span aria-hidden className="symbol content" />읽기 화면 개선</h3>
    <p>마커는 제목의 위계를 구분합니다. 같은 단계에 불릿과 마커를 함께 쓰지 않습니다.</p>
    <div className="links">
      <a href={signature} download="signature.svg">시그니처 SVG</a>
      <a href={marker} download="content-marker.svg">콘텐츠 마커 SVG</a>
    </div>
  </>
}
