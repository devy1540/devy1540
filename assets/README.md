# 디자인 자료

- **[디자인 시스템](design-system/design-system.md)** — Circular Geometric의 색상, 타이포그래피, 간격, 시그니처와 마커 규격.
- **[이력서 v32](design-system/resume.md)** — A4 레이아웃과 시그니처 배경 규격. [콘텐츠 작성 기준](design-system/resume-content.md) · [가상 이력서 PDF](design-system/assets/resume-content-example.pdf) · [v32 교차 검증](design-system/resume-crosscheck-v32.md).
- **[스피카 캐릭터](spica/README.md)** — Devy의 마스코트 기본 이미지, 캐릭터 카드, 제작 프롬프트와 펫 자료.
- **[GitHub 프로필 이미지](profile/)** — 프로필 소개, 기술 스택, 경력 SVG와 [아이콘 라이선스](profile/THIRD_PARTY_NOTICES.md).

## Circular Geometric과 제품별 적용

[공통 원칙](design-system/circular-geometric.md)과 [웹 기본값](design-system/core.css)은 위의 공통 명세를 따릅니다. 시그니처와 콘텐츠 마커는 기존 SVG 원본을 사용합니다. 제품 전용 글꼴과 테마, 컴포넌트는 각 제품 저장소에서 관리합니다.

[Devy Blog](https://github.com/devy1540/devy1540.github.io/tree/main/docs/design-system)는 검토한 공통 규칙을 가져와 블로그에 적용합니다. 공통 토큰 파일 `core.css`는 [블로그 자동화](https://github.com/devy1540/devy1540.github.io/actions/workflows/sync-design-tokens.yml)가 15분마다 확인합니다. 달라진 내용은 별도 PR에서 검사한 뒤 자동 병합하고 배포합니다. [통합 문서](https://devy-archive.gitbook.io/design-system)는 블로그 저장소에서 발행합니다.

## 공통 Storybook 운영

- 프로필 저장소에서 `pnpm install --frozen-lockfile` 후 `pnpm storybook`을 실행하면 6007번 포트에서 공통 Storybook을 엽니다. 기본값은 [운영 블로그 Storybook](https://dev.devy.dev/storybook/)을 참조합니다.
- 두 저장소를 나란히 두었다면 블로그에서 `pnpm build:pages`를 실행한 뒤 이곳에서 `pnpm preview:system`을 실행합니다. [로컬 문서](http://127.0.0.1:46142/design-system/)와 [통합 Storybook](http://127.0.0.1:46142/devy1540/)에서 두 빌드를 확인합니다. 다른 경로를 사용할 때는 `pnpm preview:system /path/to/blog`로 블로그 폴더를 지정합니다.
- 제품 목록은 `.storybook/main.ts`의 `refs`에 둡니다. 블로그를 로컬에서 함께 개발할 때는 블로그 저장소의 6006번 서버를 먼저 실행하고 `BLOG_STORYBOOK_URL=http://127.0.0.1:6006 pnpm storybook`으로 연결합니다. 제품에서 공통 Storybook을 다시 참조하지 않습니다.
- `pnpm build:storybook`은 공통 예시와 `catalog.ts`의 ID, 문서의 링크를 대조합니다. `pnpm exec playwright install chromium` 후 `pnpm test:composition`으로 실제 블로그 버튼의 변경과 공통 화면 복귀를 확인합니다. 이 테스트는 참조한 블로그의 네트워크 연결이 필요합니다.
- Pages 소스를 GitHub Actions로 설정하면 `main`의 관련 변경에 따라 `storybook-static/`만 배포합니다. 사용자 사이트의 도메인을 상속하는 프로젝트 경로는 `https://dev.devy.dev/devy1540/`입니다. 별도 CNAME은 넣지 않습니다.
- 블로그의 GitBook 공간은 그대로 유지합니다. 공통 문서, 스토리 목록과 SVG는 블로그 저장소에서 `pnpm design:sync ../devy1540`을 실행한 뒤 별도 PR로 검토합니다. 제품 예시 자체는 각 Storybook에서 불러옵니다. 설치 순서는 [블로그 운영 문서](https://github.com/devy1540/devy1540.github.io/blob/main/docs/design-system-operations.md)를 따릅니다.
