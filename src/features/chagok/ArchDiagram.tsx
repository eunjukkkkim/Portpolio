// 차곡차곡 시스템 구성도 (SVG).
// 가운데 iPhone, 왼쪽 외부 서비스, 오른쪽 서버, 아래 출시 흐름과 운영.
import s from "./chagok.module.css";

const INK = "var(--ck-ink)";
const SOFT = "var(--ck-ink-soft)";

function Node({
  x,
  y,
  w,
  h = 56,
  title,
  sub,
  fill = "#fff",
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  title: string;
  sub?: string;
  fill?: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={fill} stroke={INK} strokeWidth={2} />
      <text x={x + w / 2} y={sub ? y + h / 2 - 4 : y + h / 2 + 5} textAnchor="middle" fontSize={15} fontWeight={700} fill={INK}>
        {title}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 15} textAnchor="middle" fontSize={12} fill={SOFT}>
          {sub}
        </text>
      )}
    </g>
  );
}

// 데이터 저장소는 원통으로 그린다
function Store({ x, y, w, title, sub, fill = "var(--ck-lcd)" }: { x: number; y: number; w: number; title: string; sub: string; fill?: string }) {
  const h = 70;
  const ry = 9;
  return (
    <g>
      <path
        d={`M${x},${y + ry} v${h - ry * 2} a${w / 2},${ry} 0 0 0 ${w},0 v${-(h - ry * 2)}`}
        fill={fill}
        stroke={INK}
        strokeWidth={2}
      />
      <ellipse cx={x + w / 2} cy={y + ry} rx={w / 2} ry={ry} fill={fill} stroke={INK} strokeWidth={2} />
      <text x={x + w / 2} y={y + 40} textAnchor="middle" fontSize={15} fontWeight={700} fill={INK}>
        {title}
      </text>
      <text x={x + w / 2} y={y + 57} textAnchor="middle" fontSize={12} fill={SOFT}>
        {sub}
      </text>
    </g>
  );
}

function Group({ x, y, w, h, label, fill = "none" }: { x: number; y: number; w: number; h: number; label: string; fill?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} fill={fill} stroke={SOFT} strokeWidth={1.5} strokeDasharray="6 5" />
      <text x={x + 14} y={y + 24} fontSize={14} fontWeight={700} fill={SOFT}>
        {label}
      </text>
    </g>
  );
}

function Arrow({ d, both, dashed }: { d: string; both?: boolean; dashed?: boolean }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={INK}
      strokeWidth={1.8}
      strokeDasharray={dashed ? "5 4" : undefined}
      markerEnd="url(#ck-arrow)"
      markerStart={both ? "url(#ck-arrow-start)" : undefined}
    />
  );
}

function Label({ x, y, lines, anchor = "middle" }: { x: number; y: number; lines: string[]; anchor?: "middle" | "start" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={12} fill={SOFT}>
      {lines.map((l, i) => (
        <tspan key={l} x={x} dy={i === 0 ? 0 : 15}>
          {l}
        </tspan>
      ))}
    </text>
  );
}

export function ArchDiagram() {
  return (
    <figure className={s.arch}>
      <div className={s.archScroll}>
        <svg viewBox="0 0 1000 560" role="img" aria-labelledby="ck-arch-title" className={s.archSvg}>
          <title id="ck-arch-title">
            차곡차곡 시스템 구성도: 위젯과 Apple Watch는 요청을 앱에 전달하고, 앱은 기록 원본을 기기 저장소에 둡니다. 로그인하면 서버
            함수를 거쳐 PostgreSQL에 백업하고 동기화합니다. 앱은 결제, 광고, 오류, 사용 기록을 외부 서비스로 보냅니다. GitHub Actions와 EAS
            Build를 거쳐 App Store로 배포하고, 서버는 매일 암호화 백업과 5분 단위 점검을 받습니다.
          </title>
          <defs>
            <marker id="ck-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill={INK} />
            </marker>
            <marker id="ck-arrow-start" viewBox="0 0 10 10" refX="1" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M10,0 L0,5 L10,10 z" fill={INK} />
            </marker>
          </defs>

          {/* 외부 서비스 */}
          <Group x={10} y={20} w={220} h={360} label="외부 서비스" />
          <Node x={30} y={56} w={180} title="RevenueCat" sub="인앱 결제와 구독" />
          <Node x={30} y={134} w={180} title="AdMob" sub="광고" />
          <Node x={30} y={212} w={180} title="Sentry" sub="오류 추적" />
          <Node x={30} y={290} w={180} title="PostHog" sub="사용 흐름 분석" />

          {/* iPhone */}
          <Group x={300} y={20} w={360} h={360} label="iPhone" fill="var(--ck-ivory)" />
          <Node x={340} y={56} w={280} h={64} title="앱" sub="React Native" fill="#fff" />
          <Node x={340} y={190} w={130} title="홈 화면 위젯" sub="요청만 남김" />
          <Node x={490} y={190} w={130} title="Apple Watch" sub="요청만 남김" />
          <Store x={410} y={290} w={140} title="기기 저장소" sub="기록의 원본" />
          <Arrow d="M405,190 V124" />
          <Arrow d="M555,190 V124" />
          <Label x={398} y={162} lines={["요청"]} anchor="end" />
          <Arrow d="M480,120 V286" both />

          {/* 앱에서 외부 서비스로 */}
          <Arrow d="M340,88 L214,84" />
          <Arrow d="M340,92 L214,162" />
          <Arrow d="M340,96 L214,240" />
          <Arrow d="M340,100 L214,318" />
          <Label x={265} y={338} lines={["결제, 광고,", "오류,", "사용 기록"]} />

          {/* 서버 */}
          <Group x={730} y={20} w={260} h={360} label="서버 (Supabase 자체 호스팅)" />
          <Node x={750} y={56} w={220} title="서버 함수" sub="권한을 검사한 쓰기만 처리" />
          <Store x={790} y={160} w={140} title="PostgreSQL" sub="앱에는 읽기만 허용" />
          <Node x={750} y={290} w={220} title="Edge Functions" sub="계정 삭제, 로그인 연결 해제" />
          <Arrow d="M860,112 V156" />
          <Arrow d="M860,290 V234" />

          {/* 앱과 서버 */}
          <Arrow d="M620,84 H746" both />
          <Label x={695} y={110} lines={["로그인 시", "백업과", "동기화"]} />

          {/* 출시 흐름 */}
          <Group x={10} y={410} w={660} h={130} label="출시" />
          <Node x={30} y={456} w={170} title="GitHub Actions" sub="버전 브랜치와 태그" />
          <Node x={250} y={456} w={170} title="EAS Build" sub="스토어 빌드" />
          <Node x={470} y={456} w={170} title="App Store" sub="7개국 배포" />
          <Arrow d="M200,484 H246" />
          <Arrow d="M420,484 H466" />
          <Arrow d="M555,456 V384" />
          <Label x={565} y={430} lines={["설치와 업데이트"]} anchor="start" />

          {/* 운영 */}
          <Group x={730} y={410} w={260} h={130} label="운영" />
          <Node x={746} y={456} w={110} title="모니터링" sub="5분 단위 점검" />
          <Node x={866} y={456} w={110} title="외부 백업" sub="매일 암호화" />
          <Arrow d="M801,456 V384" dashed />
          <Arrow d="M921,384 V452" />
        </svg>
      </div>
      <figcaption className={s.archCaption}>실선은 데이터와 배포 흐름, 점선은 점검과 관리 흐름입니다.</figcaption>
    </figure>
  );
}
