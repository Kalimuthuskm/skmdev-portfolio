export type WorkVisualKind =
  | "crawler"
  | "knowledge"
  | "storage"
  | "queue"
  | "auth"
  | "frontend";

const MOCK_TITLES: Record<WorkVisualKind, string> = {
  crawler: "crawl.worker",
  knowledge: "tenant.kb",
  storage: "storage.node",
  queue: "sync.service",
  auth: "auth.flow",
  frontend: "skm-bakery",
};

export function WorkVisual({ kind }: { kind: WorkVisualKind }) {
  return (
    <div className="work-visual" aria-hidden="true">
      <div className="mock">
        <div className="mock-bar">
          <span className="mock-dot" />
          <span className="mock-dot" />
          <span className="mock-dot" />
          <span className="mock-title">{MOCK_TITLES[kind]}</span>
        </div>
        <div className="mock-body">{renderBody(kind)}</div>
      </div>
    </div>
  );
}

function renderBody(kind: WorkVisualKind) {
  switch (kind) {
    case "crawler":
      return (
        <>
          <div className="mock-row">
            <span className="mock-key">GET /</span>
            <span className="mock-value mock-ok">200</span>
          </div>
          <div className="mock-row">
            <span className="mock-key">normalize(url)</span>
            <span className="mock-value">dedup</span>
          </div>
          <div className="mock-row">
            <span className="mock-key">enqueue</span>
            <span className="mock-value">rabbitmq</span>
          </div>
          <div className="mock-row">
            <span>depth 3</span>
            <span className="mock-bar-track">
              <span className="mock-bar-fill" style={{ width: "68%" }} />
            </span>
          </div>
        </>
      );
    case "knowledge":
      return (
        <>
          <div className="mock-row">
            <span className="mock-key">tenant</span>
            <span className="mock-value mock-ok">acme · RLS</span>
          </div>
          <div className="mock-row">
            <span className="mock-key">article</span>
            <span className="mock-value">public</span>
          </div>
          <div className="mock-row">
            <span className="mock-key">query</span>
            <span className="mock-value">jOOQ</span>
          </div>
          <div className="mock-cols">
            <div className="mock-cell">
              <strong>tenant_a</strong>18 rows
            </div>
            <div className="mock-cell">
              <strong>tenant_b</strong>42 rows
            </div>
            <div className="mock-cell">
              <strong>tenant_c</strong>07 rows
            </div>
          </div>
        </>
      );
    case "storage":
      return (
        <>
          <div className="mock-row">
            <span className="mock-key">chunk 001</span>
            <span className="mock-value mock-ok">AES</span>
          </div>
          <div className="mock-row">
            <span className="mock-key">chunk 002</span>
            <span className="mock-value mock-ok">AES</span>
          </div>
          <div className="mock-row">
            <span className="mock-key">access</span>
            <span className="mock-value">RBAC</span>
          </div>
          <div className="mock-cols">
            <div className="mock-cell">
              <strong>owner</strong>write
            </div>
            <div className="mock-cell">
              <strong>viewer</strong>read
            </div>
            <div className="mock-cell">
              <strong>guest</strong>none
            </div>
          </div>
        </>
      );
    case "queue":
      return (
        <>
          <div className="mock-row">
            <span className="mock-key">task · new</span>
            <span className="mock-value">local</span>
          </div>
          <div className="mock-row">
            <span className="mock-key">task · queued</span>
            <span className="mock-value mock-warn">pending</span>
          </div>
          <div className="mock-row">
            <span className="mock-key">task · synced</span>
            <span className="mock-value mock-ok">ok</span>
          </div>
          <div className="mock-row">
            <span>flush</span>
            <span className="mock-bar-track">
              <span className="mock-bar-fill" style={{ width: "82%" }} />
            </span>
          </div>
        </>
      );
    case "auth":
      return (
        <>
          <div className="mock-row">
            <span className="mock-key">request</span>
            <span className="mock-value">email</span>
          </div>
          <div className="mock-row">
            <span className="mock-key">token</span>
            <span className="mock-value mock-warn">15m</span>
          </div>
          <div className="mock-row">
            <span className="mock-key">verify</span>
            <span className="mock-value mock-ok">ok</span>
          </div>
          <div className="mock-cols">
            <div className="mock-cell">
              <strong>1</strong>request
            </div>
            <div className="mock-cell">
              <strong>2</strong>mail
            </div>
            <div className="mock-cell">
              <strong>3</strong>verify
            </div>
          </div>
        </>
      );
    case "frontend":
      return (
        <>
          <div className="mock-cols">
            <div className="mock-cell">
              <strong>home</strong>hero
            </div>
            <div className="mock-cell">
              <strong>menu</strong>grid
            </div>
            <div className="mock-cell">
              <strong>order</strong>form
            </div>
          </div>
          <div className="mock-row">
            <span className="mock-key">React</span>
            <span className="mock-value">Vite</span>
          </div>
          <div className="mock-row">
            <span className="mock-key">layout</span>
            <span className="mock-value mock-ok">responsive</span>
          </div>
          <div className="mock-row">
            <span>build</span>
            <span className="mock-bar-track">
              <span className="mock-bar-fill" style={{ width: "94%" }} />
            </span>
          </div>
        </>
      );
    default:
      return null;
  }
}
