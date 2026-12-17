import { ArrowRight, CircuitBoard, Database, FileSpreadsheet, House, Network, NotebookPen, Wrench } from 'lucide-react';

const notes = {
  4: {
    kind: '01 / Data automation',
    steps: ['Audit + inventory CSVs', 'Match serial numbers', 'Standardized report'],
    caption: 'Workflow illustration · no company data',
    detailLabel: 'What it replaced',
    detail: 'The script reconciles two data sources into one consistent report instead of matching the records by hand.',
    icon: Database,
    accent: 'text-sky-300',
  },
  5: {
    kind: '02 / Network infrastructure',
    steps: ['Internet', 'N150 · OPNsense', 'Home devices'],
    caption: 'Simplified network · no private addresses',
    detailLabel: 'What I troubleshot',
    detail: 'I investigated devices that joined Wi-Fi but could not reach the internet, checking addressing and gateway settings.',
    icon: Network,
    accent: 'text-teal-300',
  },
  6: {
    kind: '03 / Installed hardware',
    steps: ['USB-C power bank', 'ESP32 · WLED', 'Addressable LEDs'],
    caption: 'Functional diagram · not the PCB layout',
    detailLabel: 'How I assembled and tested it',
    detail: 'I soldered header pins onto the ESP32, seated it in the custom PCB, and configured WLED. Before installation, I tested the assembled unit, measured the 12 V rail, and used a multimeter to verify continuity from the LED data connection to GPIO4.',
    icon: CircuitBoard,
    accent: 'text-amber-300',
  },
  7: {
    kind: '04 / Home automation',
    steps: ['Raspberry Pi 5', 'Home Assistant', 'Rooms + alerts'],
    caption: 'System overview · no camera footage',
    detailLabel: 'What I tested',
    detail: 'I tested the camera views and mobile alerts as well as the dashboard used to access the controls.',
    icon: House,
    accent: 'text-emerald-300',
  },
  8: {
    kind: '05 / Local AI tooling',
    steps: ['Ollama', 'Hermes agents', 'Obsidian notes'],
    caption: 'Components of the local setup',
    detailLabel: 'What I configured',
    detail: 'The agents have different roles for home automation and networking, with a shared troubleshooting reference.',
    icon: NotebookPen,
    accent: 'text-violet-300',
  },
  9: {
    kind: '06 / PC hardware repair',
    steps: ['Inspect AM4 socket', 'Repair bent contact', 'Verify PC works'],
    caption: 'Diagnostic and repair sequence',
    detailLabel: 'What I verified',
    detail: 'The motherboard worked again after reassembly.',
    icon: Wrench,
    accent: 'text-orange-300',
  },
} as const;

type NoteId = keyof typeof notes;

export function isBuildNote(id: number): id is NoteId {
  return Object.hasOwn(notes, id);
}

export default function BuildNote({ id, title, description, technologies, featured }: {
  id: NoteId;
  title: string;
  description: string;
  technologies: string[];
  featured: boolean;
}) {
  const note = notes[id];
  const Icon = note.icon;
  const isBoard = id === 6;

  return (
    <article className={`grid overflow-hidden rounded-2xl border bg-slate-950/85 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] ${isBoard ? 'border-amber-300/35' : 'border-slate-700/70'}`}>
      <figure className={`flex min-w-0 flex-col justify-center border-b border-white/10 bg-[radial-gradient(circle,#64748b40_1px,transparent_1px)] bg-[size:16px_16px] md:border-b-0 md:border-r ${isBoard ? 'bg-[#211b12]' : 'bg-[#101a2b]'} ${featured ? 'p-5 sm:p-7' : 'p-5'}`}>
        <div className={`mb-4 flex items-center gap-2 font-mono text-[11px] font-semibold tracking-widest uppercase ${note.accent}`}>
          <Icon aria-hidden="true" size={17} />
          {note.kind}
        </div>
        {id === 4 ? (
          <div aria-label="Audit and inventory files flow into DuckDB and produce a standard report" className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 font-mono text-xs sm:gap-3">
            <div className="grid gap-2">
              {['audit.csv', 'inventory.csv'].map(file => (
                <div key={file} className="flex items-center gap-1.5 break-all rounded border border-sky-300/25 bg-slate-950 p-2 text-sky-100">
                  <FileSpreadsheet aria-hidden="true" size={13} className="shrink-0" />{file}
                </div>
              ))}
            </div>
            <ArrowRight aria-hidden="true" size={15} className="text-sky-300" />
            <div className="rounded-lg border border-sky-300/40 bg-slate-950 px-2.5 py-3 text-sky-100">
              <strong className="block">DuckDB</strong>
              <span className="block text-[10px] text-slate-300">join by serial</span>
            </div>
            <div className="col-span-3 border-t border-dashed border-sky-300/35 pt-2 text-right text-sky-100">Result: report.csv</div>
          </div>
        ) : (
          <div role="img" aria-label={note.steps.join(', ')} className={`flex items-stretch rounded-xl border bg-slate-950/90 p-2.5 ${isBoard ? 'border-amber-300/45' : 'border-slate-600/80'}`}>
            {note.steps.map((step, i) => (
              <div className={`flex min-w-0 flex-1 items-center ${note.accent}`} key={step}>
                <span className={`flex min-h-12 min-w-0 grow items-center justify-center rounded-md border px-1 py-2 text-center font-mono text-[11px] leading-tight sm:px-2 sm:text-xs ${i === 1 ? 'border-current bg-white/10 font-semibold' : 'border-white/15'}`}>{step}</span>
                {i < note.steps.length - 1 && <ArrowRight aria-hidden="true" size={14} className="mx-0.5 shrink-0 sm:mx-1.5" />}
              </div>
            ))}
          </div>
        )}
        <figcaption className="mt-3 font-mono text-[11px] text-slate-300">{note.caption}</figcaption>
      </figure>
      <div className={featured ? 'p-5 sm:p-7 lg:p-8' : 'p-5 sm:p-6'}>
        <h3 className={`font-semibold tracking-tight text-white ${featured ? 'text-2xl' : 'text-xl'}`}>{title}</h3>
        <p className="mt-2 max-w-prose text-sm leading-relaxed text-slate-200">{description}</p>
        {featured && (
          <p className="mt-4 max-w-prose border-l border-slate-600 pl-3 text-sm leading-relaxed text-slate-300">
            <strong className={note.accent}>{note.detailLabel}: </strong>{note.detail}
          </p>
        )}
        <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-slate-300">
          {technologies.map(technology => <li key={technology}>{technology}</li>)}
        </ul>
      </div>
    </article>
  );
}
