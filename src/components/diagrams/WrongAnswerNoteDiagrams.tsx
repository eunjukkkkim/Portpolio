import { Figure } from "./Figure";
import { FlowRow } from "./FrontendSystemDiagrams";

/* 오답노트 WebView 개발(이감) 전용 도식 */

export function DeployPipeline() {
  return (
    <Figure caption="직접 구축한 프론트엔드 배포 파이프라인">
      <FlowRow
        edges={["push", "build", "QA 후"]}
        nodes={[
          { name: "GitHub", desc: "브랜치별로 개발, 운영 배포 대상 구분" },
          { name: "Jenkins", desc: "GitHub 연동으로 빌드 자동 실행" },
          { name: "개발 서버", desc: "Nginx 배포, 재시작까지 자동화" },
          { name: "운영 서버", desc: "배포 전 태그 관리, Nginx로 SPA 라우팅 처리", accent: true },
        ]}
      />
    </Figure>
  );
}

export const wrongAnswerNoteDiagrams = {
  sections: {
    "배포 환경이 없던 새 프로젝트": <DeployPipeline />,
  },
};
