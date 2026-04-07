import { useState, useEffect, useRef } from "react";

const DEFAULT_DATA = {
  name: "김민준",
  title: "프로덕트 디자이너 & UX 리서처",
  tagline: "사람 중심의 디자인으로 더 나은 경험을 만듭니다",
  email: "minjun.kim@email.com",
  phone: "010-1234-5678",
  location: "서울, 대한민국",
  linkedin: "linkedin.com/in/minjunkim",
  summary:
    "5년간 B2B SaaS 및 핀테크 도메인에서 프로덕트 디자인을 리드해온 경험을 바탕으로, 데이터 기반의 UX 의사결정과 크로스펑셔널 협업에 강점을 보유하고 있습니다. 디자인 시스템 구축부터 사용성 테스트까지 전체 프로세스를 주도한 경험이 있습니다.",
  experiences: [
    {
      id: 1,
      company: "Kakao Pay",
      role: "Senior Product Designer",
      period: "2022.03 — 현재",
      desc: "결제 플로우 리디자인을 통해 전환율 23% 향상. Figma 기반 디자인 시스템 구축 및 팀 내 디자인 토큰 표준화를 주도.",
    },
    {
      id: 2,
      company: "Toss (Viva Republica)",
      role: "Product Designer",
      period: "2020.06 — 2022.02",
      desc: "개인 자산관리 탭 0→1 설계 및 론칭. 500만 MAU 대상 A/B 테스트 운영, 리텐션 15% 개선 기록.",
    },
    {
      id: 3,
      company: "Naver Webtoon",
      role: "UX Designer",
      period: "2019.01 — 2020.05",
      desc: "글로벌 웹툰 리더 앱 UX 개선 프로젝트 참여. 뷰어 인터페이스 간소화로 평균 세션 시간 11분 달성.",
    },
  ],
  skills: ["Product Strategy", "Design Systems", "Figma / Prototyping", "User Research", "A/B Testing", "Data Analytics", "Cross-functional Leadership"],
  education: [
    { id: 1, school: "연세대학교", major: "시각디자인학과 학사", period: "2015 — 2019" },
    { id: 2, school: "Google UX Design Certificate", major: "Professional Certificate", period: "2020" },
  ],
  coverLetter: {
    recipient: "채용 담당자 귀중",
    opening: "안녕하세요. 귀사의 Principal Product Designer 포지션에 지원하게 된 김민준입니다.",
    body1:
      "저는 지난 5년간 Kakao Pay와 Toss에서 수백만 사용자를 위한 금융 서비스 UX를 설계하며, 복잡한 문제를 단순하고 아름다운 경험으로 전환하는 일에 깊은 열정을 가져왔습니다. 특히 '디자인은 단순히 보기 좋은 것이 아니라, 사용자의 행동을 바꾸는 것'이라는 철학 아래 모든 프로젝트에 임해 왔습니다.",
    body2:
      "귀사의 제품 비전인 '기술로 일상을 더 편리하게'는 제가 평소 추구하는 디자인 가치와 정확히 일치합니다. 저는 입사 후 초기 3개월 안에 현재 프로덕트의 핵심 사용자 여정을 분석하고, 개선 기회를 구체적인 데이터와 함께 제안드릴 수 있습니다.",
    closing:
      "부족한 글 읽어주셔서 감사드리며, 면접을 통해 저의 경험과 열정을 직접 보여드릴 기회를 주신다면 최선을 다하겠습니다.",
    sign: "김민준 드림",
  },
};

function EditableText({ value, onChange, tag: Tag = "span", className = "", multiline = false, style = {} }) {
  const ref = useRef(null);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (ref.current && !editing) ref.current.textContent = value;
  }, [value, editing]);

  const handleBlur = () => {
    setEditing(false);
    onChange(ref.current.textContent);
  };

  return (
    <Tag
      ref={ref}
      contentEditable
      suppressContentEditableWarning
      onFocus={() => setEditing(true)}
      onBlur={handleBlur}
      className={className}
      style={{
        outline: "none",
        borderBottom: "1.5px dashed rgba(201,169,110,0.5)",
        cursor: "text",
        minWidth: "60px",
        display: multiline ? "block" : "inline",
        ...style,
      }}
    />
  );
}

export default function Portfolio() {
  const [tab, setTab] = useState("resume");
  const [editMode, setEditMode] = useState(false);
  const [data, setData] = useState(DEFAULT_DATA);
  const [saved, setSaved] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const result = await window.storage.get("portfolio_data");
        if (result && result.value) {
          setData(JSON.parse(result.value));
        }
      } catch {}
      setLoaded(true);
    };
    loadData();
  }, []);

  const saveData = async (newData) => {
    try {
      await window.storage.set("portfolio_data", JSON.stringify(newData));
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch {}
  };

  const update = (path, value) => {
    const newData = JSON.parse(JSON.stringify(data));
    const keys = path.split(".");
    let obj = newData;
    for (let i = 0; i < keys.length - 1; i++) {
      obj = obj[keys[i]];
    }
    obj[keys[keys.length - 1]] = value;
    setData(newData);
    saveData(newData);
  };

  const updateExp = (id, field, value) => {
    const newData = JSON.parse(JSON.stringify(data));
    const exp = newData.experiences.find((e) => e.id === id);
    if (exp) exp[field] = value;
    setData(newData);
    saveData(newData);
  };

  const updateEdu = (id, field, value) => {
    const newData = JSON.parse(JSON.stringify(data));
    const edu = newData.education.find((e) => e.id === id);
    if (edu) edu[field] = value;
    setData(newData);
    saveData(newData);
  };

  const updateSkill = (i, value) => {
    const newData = JSON.parse(JSON.stringify(data));
    newData.skills[i] = value;
    setData(newData);
    saveData(newData);
  };

  const addExp = () => {
    const newData = JSON.parse(JSON.stringify(data));
    newData.experiences.push({ id: Date.now(), company: "회사명", role: "직책", period: "YYYY — YYYY", desc: "업무 설명을 입력하세요." });
    setData(newData);
    saveData(newData);
  };

  const removeExp = (id) => {
    const newData = JSON.parse(JSON.stringify(data));
    newData.experiences = newData.experiences.filter((e) => e.id !== id);
    setData(newData);
    saveData(newData);
  };

  const addSkill = () => {
    const newData = JSON.parse(JSON.stringify(data));
    newData.skills.push("새 스킬");
    setData(newData);
    saveData(newData);
  };

  const removeSkill = (i) => {
    const newData = JSON.parse(JSON.stringify(data));
    newData.skills.splice(i, 1);
    setData(newData);
    saveData(newData);
  };

  const gold = "#C9A96E";
  const goldLight = "#E8D5A3";
  const dark = "#0D0D0D";
  const charcoal = "#1A1A1A";
  const surface = "#222222";
  const muted = "#888";
  const text = "#E8E4DC";
  const textSec = "#A09888";

  if (!loaded) return (
    <div style={{ minHeight: "100vh", background: dark, display: "flex", alignItems: "center", justifyContent: "center", color: gold, fontFamily: "'Cormorant Garamond', serif", fontSize: "1.5rem" }}>
      불러오는 중…
    </div>
  );

  const Field = ({ path, value, tag, multiline, style: s, className }) =>
    editMode ? (
      <EditableText value={value} onChange={(v) => update(path, v)} tag={tag} multiline={multiline} style={s} className={className} />
    ) : (
      <tag style={s} className={className}>{value}</tag>
    );

  return (
    <div style={{ fontFamily: "'DM Serif Display', 'Cormorant Garamond', Georgia, serif", background: dark, minHeight: "100vh", color: text }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0D0D0D; }
        .editable-hover:hover { background: rgba(201,169,110,0.06); border-radius: 3px; }
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; }
          .print-area { background: white !important; color: #111 !important; }
        }
      `}</style>

      {/* Top Bar */}
      <div className="no-print" style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(13,13,13,0.95)", backdropFilter: "blur(12px)", borderBottom: `0.5px solid rgba(201,169,110,0.2)`, padding: "12px 40px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", gap: 0 }}>
          {["resume", "cover"].map((t) => (
            <button key={t} onClick={() => setTab(t)} style={{ background: "none", border: "none", cursor: "pointer", padding: "8px 20px", fontFamily: "'DM Sans', sans-serif", fontSize: "13px", letterSpacing: "0.08em", fontWeight: 500, color: tab === t ? gold : muted, borderBottom: tab === t ? `1.5px solid ${gold}` : "1.5px solid transparent", transition: "all 0.2s" }}>
              {t === "resume" ? "이력서" : "자기소개서"}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          {saved && <span style={{ fontSize: "12px", color: "#5DBF8A", fontFamily: "'DM Sans', sans-serif" }}>✓ 저장됨</span>}
          <button onClick={() => setEditMode(!editMode)} style={{ background: editMode ? gold : "transparent", border: `1px solid ${editMode ? gold : "rgba(201,169,110,0.4)"}`, borderRadius: "4px", cursor: "pointer", padding: "7px 16px", fontFamily: "'DM Sans', sans-serif", fontSize: "12px", letterSpacing: "0.06em", fontWeight: 500, color: editMode ? dark : gold, transition: "all 0.2s" }}>
            {editMode ? "✓ 편집 완료" : "✎ 편집"}
          </button>
          <button onClick={() => window.print()} style={{ background: "transparent", border: `1px solid rgba(201,169,110,0.3)`, borderRadius: "4px", cursor: "pointer", padding: "7px 16px", fontFamily: "'DM Sans', sans-serif", fontSize: "12px", letterSpacing: "0.06em", fontWeight: 500, color: textSec, transition: "all 0.2s" }}>
            ⎙ 인쇄
          </button>
        </div>
      </div>

      {editMode && (
        <div className="no-print" style={{ background: "rgba(201,169,110,0.08)", borderBottom: `0.5px solid rgba(201,169,110,0.2)`, padding: "10px 40px", fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: gold, letterSpacing: "0.05em" }}>
          ✎ 편집 모드 — 텍스트를 클릭하여 직접 수정하세요. 수정 내용은 자동 저장됩니다.
        </div>
      )}

      {/* Resume View */}
      {tab === "resume" && (
        <div className="print-area" style={{ maxWidth: "900px", margin: "0 auto", padding: "60px 40px 100px" }}>
          {/* Hero Header */}
          <div style={{ marginBottom: "60px", borderBottom: `0.5px solid rgba(201,169,110,0.2)`, paddingBottom: "40px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "20px" }}>
              <div>
                <div style={{ fontSize: "11px", letterSpacing: "0.25em", color: gold, fontFamily: "'DM Sans', sans-serif", fontWeight: 500, marginBottom: "12px", textTransform: "uppercase" }}>
                  Portfolio — {new Date().getFullYear()}
                </div>
                {editMode ? (
                  <EditableText value={data.name} onChange={(v) => update("name", v)} tag="h1" style={{ fontSize: "clamp(42px, 6vw, 72px)", fontWeight: 400, lineHeight: 1.1, color: text, fontFamily: "'DM Serif Display', serif", letterSpacing: "-0.02em" }} />
                ) : (
                  <h1 style={{ fontSize: "clamp(42px, 6vw, 72px)", fontWeight: 400, lineHeight: 1.1, color: text, fontFamily: "'DM Serif Display', serif", letterSpacing: "-0.02em" }}>{data.name}</h1>
                )}
                {editMode ? (
                  <EditableText value={data.title} onChange={(v) => update("title", v)} tag="p" style={{ fontSize: "18px", color: gold, fontFamily: "'DM Sans', sans-serif", fontWeight: 300, marginTop: "8px", letterSpacing: "0.02em" }} />
                ) : (
                  <p style={{ fontSize: "18px", color: gold, fontFamily: "'DM Sans', sans-serif", fontWeight: 300, marginTop: "8px", letterSpacing: "0.02em" }}>{data.title}</p>
                )}
                {editMode ? (
                  <EditableText value={data.tagline} onChange={(v) => update("tagline", v)} tag="p" style={{ fontSize: "14px", color: textSec, fontFamily: "'DM Sans', sans-serif", fontStyle: "italic", marginTop: "6px" }} />
                ) : (
                  <p style={{ fontSize: "14px", color: textSec, fontFamily: "'DM Sans', sans-serif", fontStyle: "italic", marginTop: "6px" }}>{data.tagline}</p>
                )}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", textAlign: "right" }}>
                {[
                  { key: "email", icon: "✉" },
                  { key: "phone", icon: "☏" },
                  { key: "location", icon: "◎" },
                  { key: "linkedin", icon: "⊞" },
                ].map(({ key, icon }) => (
                  <div key={key} style={{ display: "flex", alignItems: "center", gap: "8px", justifyContent: "flex-end" }}>
                    <span style={{ fontSize: "11px", color: muted, fontFamily: "'DM Sans', sans-serif" }}>{icon}</span>
                    {editMode ? (
                      <EditableText value={data[key]} onChange={(v) => update(key, v)} tag="span" style={{ fontSize: "13px", color: textSec, fontFamily: "'DM Sans', sans-serif" }} />
                    ) : (
                      <span style={{ fontSize: "13px", color: textSec, fontFamily: "'DM Sans', sans-serif" }}>{data[key]}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Two-column layout */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: "60px" }}>
            {/* Left column */}
            <div>
              {/* Summary */}
              <section style={{ marginBottom: "48px" }}>
                <h2 style={{ fontSize: "11px", letterSpacing: "0.2em", color: gold, fontFamily: "'DM Sans', sans-serif", fontWeight: 500, textTransform: "uppercase", marginBottom: "16px" }}>
                  요약
                </h2>
                {editMode ? (
                  <EditableText value={data.summary} onChange={(v) => update("summary", v)} tag="p" multiline style={{ fontSize: "15px", lineHeight: 1.8, color: textSec, fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }} />
                ) : (
                  <p style={{ fontSize: "15px", lineHeight: 1.8, color: textSec, fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}>{data.summary}</p>
                )}
              </section>

              {/* Experience */}
              <section style={{ marginBottom: "48px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
                  <h2 style={{ fontSize: "11px", letterSpacing: "0.2em", color: gold, fontFamily: "'DM Sans', sans-serif", fontWeight: 500, textTransform: "uppercase" }}>
                    경력
                  </h2>
                  {editMode && (
                    <button onClick={addExp} style={{ background: "none", border: `1px solid rgba(201,169,110,0.3)`, borderRadius: "3px", color: gold, fontSize: "11px", padding: "4px 10px", cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>
                      + 추가
                    </button>
                  )}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                  {data.experiences.map((exp, idx) => (
                    <div key={exp.id} style={{ display: "flex", gap: "24px", paddingBottom: "28px", marginBottom: "28px", borderBottom: idx < data.experiences.length - 1 ? `0.5px solid rgba(255,255,255,0.06)` : "none", position: "relative" }}>
                      <div style={{ width: "3px", background: `linear-gradient(to bottom, ${gold}, transparent)`, borderRadius: "2px", flexShrink: 0, marginTop: "4px" }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "4px" }}>
                          <div>
                            {editMode ? (
                              <EditableText value={exp.company} onChange={(v) => updateExp(exp.id, "company", v)} tag="span" style={{ fontSize: "16px", fontWeight: 400, color: text, fontFamily: "'DM Serif Display', serif" }} />
                            ) : (
                              <span style={{ fontSize: "16px", fontWeight: 400, color: text, fontFamily: "'DM Serif Display', serif" }}>{exp.company}</span>
                            )}
                            <span style={{ color: "rgba(201,169,110,0.4)", margin: "0 8px", fontFamily: "'DM Sans', sans-serif" }}>—</span>
                            {editMode ? (
                              <EditableText value={exp.role} onChange={(v) => updateExp(exp.id, "role", v)} tag="span" style={{ fontSize: "13px", color: gold, fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }} />
                            ) : (
                              <span style={{ fontSize: "13px", color: gold, fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}>{exp.role}</span>
                            )}
                          </div>
                          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                            {editMode ? (
                              <EditableText value={exp.period} onChange={(v) => updateExp(exp.id, "period", v)} tag="span" style={{ fontSize: "11px", color: muted, fontFamily: "'DM Sans', sans-serif", whiteSpace: "nowrap" }} />
                            ) : (
                              <span style={{ fontSize: "11px", color: muted, fontFamily: "'DM Sans', sans-serif", whiteSpace: "nowrap" }}>{exp.period}</span>
                            )}
                            {editMode && (
                              <button onClick={() => removeExp(exp.id)} style={{ background: "none", border: "none", color: "#E24B4A", cursor: "pointer", fontSize: "14px", padding: "0 4px" }}>×</button>
                            )}
                          </div>
                        </div>
                        {editMode ? (
                          <EditableText value={exp.desc} onChange={(v) => updateExp(exp.id, "desc", v)} tag="p" multiline style={{ fontSize: "13px", lineHeight: 1.7, color: textSec, fontFamily: "'DM Sans', sans-serif", fontWeight: 300, marginTop: "8px" }} />
                        ) : (
                          <p style={{ fontSize: "13px", lineHeight: 1.7, color: textSec, fontFamily: "'DM Sans', sans-serif", fontWeight: 300, marginTop: "8px" }}>{exp.desc}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Right column */}
            <div>
              {/* Skills */}
              <section style={{ marginBottom: "40px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
                  <h2 style={{ fontSize: "11px", letterSpacing: "0.2em", color: gold, fontFamily: "'DM Sans', sans-serif", fontWeight: 500, textTransform: "uppercase" }}>
                    스킬
                  </h2>
                  {editMode && (
                    <button onClick={addSkill} style={{ background: "none", border: `1px solid rgba(201,169,110,0.3)`, borderRadius: "3px", color: gold, fontSize: "11px", padding: "4px 10px", cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>
                      + 추가
                    </button>
                  )}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {data.skills.map((sk, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <div style={{ width: "4px", height: "4px", borderRadius: "50%", background: gold, flexShrink: 0 }} />
                      {editMode ? (
                        <EditableText value={sk} onChange={(v) => updateSkill(i, v)} tag="span" style={{ fontSize: "13px", color: textSec, fontFamily: "'DM Sans', sans-serif", fontWeight: 300, flex: 1 }} />
                      ) : (
                        <span style={{ fontSize: "13px", color: textSec, fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}>{sk}</span>
                      )}
                      {editMode && (
                        <button onClick={() => removeSkill(i)} style={{ background: "none", border: "none", color: "#E24B4A", cursor: "pointer", fontSize: "14px", padding: "0", lineHeight: 1 }}>×</button>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* Education */}
              <section>
                <h2 style={{ fontSize: "11px", letterSpacing: "0.2em", color: gold, fontFamily: "'DM Sans', sans-serif", fontWeight: 500, textTransform: "uppercase", marginBottom: "16px" }}>
                  학력
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  {data.education.map((edu) => (
                    <div key={edu.id}>
                      {editMode ? (
                        <EditableText value={edu.school} onChange={(v) => updateEdu(edu.id, "school", v)} tag="p" style={{ fontSize: "14px", fontWeight: 400, color: text, fontFamily: "'DM Serif Display', serif" }} />
                      ) : (
                        <p style={{ fontSize: "14px", fontWeight: 400, color: text, fontFamily: "'DM Serif Display', serif" }}>{edu.school}</p>
                      )}
                      {editMode ? (
                        <EditableText value={edu.major} onChange={(v) => updateEdu(edu.id, "major", v)} tag="p" style={{ fontSize: "12px", color: textSec, fontFamily: "'DM Sans', sans-serif", fontWeight: 300, marginTop: "2px" }} />
                      ) : (
                        <p style={{ fontSize: "12px", color: textSec, fontFamily: "'DM Sans', sans-serif", fontWeight: 300, marginTop: "2px" }}>{edu.major}</p>
                      )}
                      {editMode ? (
                        <EditableText value={edu.period} onChange={(v) => updateEdu(edu.id, "period", v)} tag="p" style={{ fontSize: "11px", color: muted, fontFamily: "'DM Sans', sans-serif", marginTop: "2px" }} />
                      ) : (
                        <p style={{ fontSize: "11px", color: muted, fontFamily: "'DM Sans', sans-serif", marginTop: "2px" }}>{edu.period}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* Decorative */}
              <div style={{ marginTop: "48px", padding: "20px", border: `0.5px solid rgba(201,169,110,0.2)`, borderRadius: "4px", background: "rgba(201,169,110,0.03)" }}>
                <p style={{ fontSize: "12px", color: "rgba(201,169,110,0.5)", fontFamily: "'DM Serif Display', serif", fontStyle: "italic", lineHeight: 1.7, textAlign: "center" }}>
                  "Design is not just what it looks like — design is how it works."
                </p>
                <p style={{ fontSize: "10px", color: muted, fontFamily: "'DM Sans', sans-serif", textAlign: "center", marginTop: "8px", letterSpacing: "0.1em" }}>— Steve Jobs</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cover Letter View */}
      {tab === "cover" && (
        <div className="print-area" style={{ maxWidth: "720px", margin: "0 auto", padding: "60px 40px 100px" }}>
          {/* Letter Header */}
          <div style={{ marginBottom: "48px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontSize: "11px", letterSpacing: "0.25em", color: gold, fontFamily: "'DM Sans', sans-serif", fontWeight: 500, textTransform: "uppercase", marginBottom: "8px" }}>
                자기소개서
              </div>
              {editMode ? (
                <EditableText value={data.name} onChange={(v) => update("name", v)} tag="h1" style={{ fontSize: "36px", fontWeight: 400, color: text, fontFamily: "'DM Serif Display', serif" }} />
              ) : (
                <h1 style={{ fontSize: "36px", fontWeight: 400, color: text, fontFamily: "'DM Serif Display', serif" }}>{data.name}</h1>
              )}
            </div>
            <div style={{ textAlign: "right" }}>
              <p style={{ fontSize: "12px", color: muted, fontFamily: "'DM Sans', sans-serif" }}>{new Date().toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" })}</p>
              {editMode ? (
                <EditableText value={data.email} onChange={(v) => update("email", v)} tag="p" style={{ fontSize: "12px", color: textSec, fontFamily: "'DM Sans', sans-serif", marginTop: "4px" }} />
              ) : (
                <p style={{ fontSize: "12px", color: textSec, fontFamily: "'DM Sans', sans-serif", marginTop: "4px" }}>{data.email}</p>
              )}
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "0.5px", background: `linear-gradient(to right, ${gold}, transparent)`, marginBottom: "48px" }} />

          {/* Letter body */}
          <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
            {editMode ? (
              <EditableText value={data.coverLetter.recipient} onChange={(v) => update("coverLetter.recipient", v)} tag="p" style={{ fontSize: "14px", color: textSec, fontFamily: "'DM Sans', sans-serif" }} />
            ) : (
              <p style={{ fontSize: "14px", color: textSec, fontFamily: "'DM Sans', sans-serif" }}>{data.coverLetter.recipient}</p>
            )}

            {["opening", "body1", "body2"].map((key) => (
              editMode ? (
                <EditableText key={key} value={data.coverLetter[key]} onChange={(v) => update(`coverLetter.${key}`, v)} tag="p" multiline style={{ fontSize: "15px", lineHeight: 1.9, color: textSec, fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }} />
              ) : (
                <p key={key} style={{ fontSize: "15px", lineHeight: 1.9, color: textSec, fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}>{data.coverLetter[key]}</p>
              )
            ))}

            {editMode ? (
              <EditableText value={data.coverLetter.closing} onChange={(v) => update("coverLetter.closing", v)} tag="p" multiline style={{ fontSize: "15px", lineHeight: 1.9, color: textSec, fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }} />
            ) : (
              <p style={{ fontSize: "15px", lineHeight: 1.9, color: textSec, fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}>{data.coverLetter.closing}</p>
            )}

            <div style={{ marginTop: "20px", paddingTop: "28px", borderTop: `0.5px solid rgba(201,169,110,0.15)` }}>
              {editMode ? (
                <EditableText value={data.coverLetter.sign} onChange={(v) => update("coverLetter.sign", v)} tag="p" style={{ fontSize: "18px", color: text, fontFamily: "'DM Serif Display', serif", fontStyle: "italic" }} />
              ) : (
                <p style={{ fontSize: "18px", color: text, fontFamily: "'DM Serif Display', serif", fontStyle: "italic" }}>{data.coverLetter.sign}</p>
              )}
              {editMode ? (
                <EditableText value={data.title} onChange={(v) => update("title", v)} tag="p" style={{ fontSize: "12px", color: gold, fontFamily: "'DM Sans', sans-serif", fontWeight: 300, marginTop: "4px", letterSpacing: "0.05em" }} />
              ) : (
                <p style={{ fontSize: "12px", color: gold, fontFamily: "'DM Sans', sans-serif", fontWeight: 300, marginTop: "4px", letterSpacing: "0.05em" }}>{data.title}</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="no-print" style={{ borderTop: `0.5px solid rgba(201,169,110,0.1)`, padding: "24px 40px", display: "flex", justifyContent: "center", alignItems: "center" }}>
        <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.15)", fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.1em" }}>
          PORTFOLIO · {data.name} · {new Date().getFullYear()}
        </p>
      </div>
    </div>
  );
}
