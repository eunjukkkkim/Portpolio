# 인수인계 (2026-11-23)

## 어디에 무엇이 있나

- **포트폴리오 사이트:** 이 worktree(`~/orca/workspaces/portpolio-eunju/bobtail`), 브랜치 `portfolio-rebuild`. 원본 폴더 `~/orca/projects/portpolio-eunju`는 예전 사이트 그대로(3000번 서버)이고 이 브랜치는 아직 push 안 함.
  - 로컬 확인: `npx next dev -p 3100`. `next build`를 돌리면 개발 서버와 `.next`가 겹쳐 500이 나니, 빌드 뒤에는 개발 서버를 다시 띄운다.
  - 데이터: `src/data/resume.ts`(이력서, 상세 페이지), 차곡차곡 소개는 `src/features/chagok/`(별도 사이트로 떼어 낼 수 있게 독립).
  - 디자인 시스템: `src/app/globals.css` 토큰, `src/components/ds/`(SideNav, Panel, StatTile, IconChip, Tag, Donut, ProjectTabs). 참고 시안 Dribbble "Personal portfolio dashboard".
  - 직군별 PDF: `npm run pdf` → `public/resume/kimeunju-resume-{base,frontend,product,fde}.pdf`. 사이트에서는 링크하지 않음(사이트는 채용 사이트 이력서에 공개하는 용도).
- **이력서 문서:** Claude Docs "김은주 이력서 2026" https://claude.ai/artifact/VJqyupUFPJm35FXA6jhZFS
  - 탭: 공고 정리(FDE 10, 프로덕트 엔지니어 9, 프론트엔드 10, 소프트웨어 엔지니어 8, 대응표), 기본, 프론트엔드, 프로덕트 엔지니어, FDE 이력서.
- **차곡차곡 저장소:** `~/Desktop/workspace/chagok-app` (분석은 `origin/main` v1.2.0 기준).

## 사용자 규칙

- 한국어. 가운뎃점(·)으로 낱말을 잇지 않는다. 확인한 사실만, 모르면 [대괄호] 빈칸.
- 원본에 없는 공고식 표현을 넣지 않는다. 약점은 쓰지 않는다. "실무에서도 이렇게 쓸 수 있다" 같은 직접 어필은 하지 않는다.
- 차곡차곡: 개인 프로젝트, 개발 기간 1개월(기획부터 배포까지), Codex 교차 검증은 하지 않음, 사용자 수와 사업자 표기는 쓰지 않음.
- LLM 기능 구현 경험 없음(이력서에 쓰지 않음).
- 프로젝트별 시기는 쓰지 않는다(회사 재직 기간만).

## 남은 일

1. **왼쪽 상단 파란 경력 카드 교체:** 1안 프로필 카드(이름, 직무와 경력 한 줄, 주력 기술, 연락처, 추천) / 2안 카드 없애고 숫자 타일을 위로 / 3안 차곡차곡 카드. 사용자 선택 대기.
2. **상세 페이지 10개**를 대시보드 배치로 맞출지 결정.
3. **문서와 사이트 문구 맞추기:** 사이트는 humanize-korean 윤문(2026-11-23, 100줄)과 히어로 문구 E안이 반영돼 Docs 이력서 탭과 조금 다르다. Docs에 반영할지 결정.
4. **확인 필요 사실:** 쿠버네티스 상세의 "UI/UX 개선 과제 17건"(PDF 6종에 없음). 차곡차곡 Claude 브라우저 확장이 App Store Connect에서 맡은 범위.
5. **배포:** Vercel Hobby, GitHub Pages, Cloudflare Pages 중 선택. 공개 범위(이름, 이메일, 전화) 확인 뒤 진행. 배포 주소가 정해지면 `profile.siteUrl`을 채우고 `npm run pdf`로 PDF에 링크를 넣는다.
6. **Storybook 배포 링크:** 정해지면 `personalProject.links.storybook`과 차곡차곡 `chagok.links.storybook`에 넣는다.
