# 차곡차곡 소개 페이지

포트폴리오 사이트의 `/projects/chagok/`에 들어가 있지만, 나중에 별도 사이트로 떼어 낼 수 있게 이 폴더 안에서 끝나도록 만들었다.

- `data.ts`: 페이지의 모든 문구와 수치. 근거는 차곡차곡 저장소 `origin/main`(v1.2.0, 2026-11-20) 기준 분석이다.
- `ChagokPage.tsx`: 페이지 컴포넌트. 포트폴리오의 `@/data/resume`나 `@/components`를 가져오지 않는다.
- `chagok.module.css`: 차곡차곡 디자인 토큰(retro-pocket-v1)으로 만든 스타일. 포트폴리오의 Tailwind 토큰에 기대지 않는다.
- `fonts.ts`: 숫자 표시용 DotGothic16.

## 분리하는 방법

1. 새 Next.js 프로젝트를 만들고 이 폴더를 `src/features/chagok/`로 복사한다.
2. 새 프로젝트의 `app/page.tsx`에서 `ChagokPage`를 렌더링하고 `chagokMetadata`를 export한다.
3. 본문 글꼴 변수 `--font-plex`가 없으면 시스템 글꼴로 대체된다. 필요하면 새 프로젝트의 layout에서 글꼴을 따로 불러온다.
