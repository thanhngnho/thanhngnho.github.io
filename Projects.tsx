import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowUpRight,
  ArrowRight,
  Github,
  X,
  Check,
  Utensils,
  Download,
  Plus,
  Minus,
  CreditCard,
  ChartNoAxesCombined,
  Sheet,
} from 'lucide-react'
import market from './series.json'
import exhibit from './adobe-exhibit.png'
type Stock = keyof typeof market
const tickers = Object.keys(market) as Stock[]
const graph = (key: Stock, index: number) => {
  const rows = market[key].series
  const min = Math.min(90, ...rows.flat()),
    max = Math.max(120, ...rows.flat())
  return rows
    .map(
      (r, i) =>
        (i ? 'L' : 'M') +
        ((i * 560) / (rows.length - 1)).toFixed(1) +
        ',' +
        (158 - ((r[index] - min) / (max - min)) * 144).toFixed(1),
    )
    .join(' ')
}
function Chart({ ticker, cover = false }: { ticker: Stock; cover?: boolean }) {
  const d = graph(ticker, 0)
  return (
    <svg
      viewBox="0 0 560 177"
      aria-hidden="true"
      className="chart"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={cover ? 'rose' : 'green'} x2="0" y2="1">
          <stop stopColor="currentColor" stopOpacity=".26" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path fill={cover ? 'url(#rose)' : 'url(#green)'} d={d + 'L560,177H0Z'} />
      <path
        fill="none"
        stroke={cover ? '#d88e9e' : '#7485a0'}
        strokeDasharray="4 5"
        strokeWidth="2"
        d={graph(ticker, 1)}
      />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
        strokeLinecap="round"
        d={d}
      />
    </svg>
  )
}
function Percent({ n }: { n: number }) {
  return (
    <>
      {n > 0 ? '+' : ''}
      {n.toFixed(1)}%
    </>
  )
}
function Quant() {
  const [stock, set] = useState<Stock>('AAPL')
  const s = market[stock]
  return (
    <>
      <p>
        I wanted to see how much it costs to sit out the bad weeks. My backtest
        buys when the 4-week average is above the 12-week average and moves to
        cash otherwise. It trades at the next weekly close and charges 0.1% per
        trade.
      </p>
      <div className="lab">
        <div className="seg">
          {tickers.map((t) => (
            <button key={t} aria-pressed={t === stock} onClick={() => set(t)}>
              {t}
            </button>
          ))}
        </div>
        <div className="axis">
          <span>JAN 2018</span>
          <span>START = 100</span>
          <span>DEC 2019</span>
        </div>
        <div className="gridded">
          <Chart ticker={stock} />
        </div>
        <table>
          <thead>
            <tr>
              <th>{stock}</th>
              <th>Return</th>
              <th>Max drawdown</th>
            </tr>
          </thead>
          <tbody>
            {['Crossover', 'Buy & hold'].map((n, i) => (
              <tr key={n}>
                <td>
                  <i className={'key k' + i} />
                  {n}
                </td>
                <td>
                  <Percent n={s.returns[i]} />
                </td>
                <td>
                  <Percent n={s.loss[i]} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <small>
          105 weekly observations per stock from Plotly’s indexed sample.
          Drawdown measures the largest drop from a previous high.
        </small>
      </div>
      <h3>What surprised me</h3>
      <p>
        Apple made the strategy look great. Then I tried the other four. It
        softened the worst drop in all five backtests, but it trailed
        buy-and-hold in four. I’m glad I didn’t stop at Apple.
      </p>
    </>
  )
}
function Adobe() {
  const [delta, change] = useState(0)
  const multiple = 12.02454848 + delta
  const pv = (13424.41906 * multiple) / Math.pow(1 + 0.09210337781, 5)
  const ev = 37287.13065 + pv
  const value = (ev - 145) / 389.2
  return (
    <>
      <p>
        In my accounting and finance class, I built a five-year model for Adobe.
        I spent a lot of time forecasting expenses. Then I noticed that one cell
        at the end of my spreadsheet was doing a lot of the work.
      </p>
      <div className="lab">
        <div className="label">Discounted cash flow · FY2027–31</div>
        <div className="readout">
          <strong>${value.toFixed(2)}</strong> per share
        </div>
        <div className="line">
          <label htmlFor="exit">Exit EV / EBITDA</label>
          <b>{multiple.toFixed(1)}×</b>
        </div>
        <input
          id="exit"
          type="range"
          min={-2}
          max={2}
          step={0.5}
          value={delta}
          aria-valuetext={multiple.toFixed(1) + ' times'}
          onChange={(e) => change(+e.target.value)}
        />
        <div className="seg">
          {[-2, 0, 2].map((x, i) => (
            <button
              key={x}
              aria-pressed={delta === x}
              onClick={() => change(x)}
            >
              {['Low', 'Base', 'High'][i]} · {12 + x}×
            </button>
          ))}
        </div>
        <div className="line">
          <span>Present value of five years of cash flow</span>
          <b>$37.29B</b>
        </div>
        <div className="line">
          <span>Present value of terminal value</span>
          <b>${(pv / 1000).toFixed(2)}B</b>
        </div>
        <div className="line">
          <span>Enterprise value</span>
          <b>${(ev / 1000).toFixed(2)}B</b>
        </div>
        <details>
          <summary>How I got the share price</summary>
          <p>
            I multiplied my FY2031 EBITDA estimate ($13,424.42M) by the exit
            multiple, then discounted it five years at 9.21%. I added the
            discounted annual cash flows, subtracted $145M of net debt and
            divided by 389.2M shares.
          </p>
          <p>
            My starting multiple is the median of Autodesk, Intuit and
            Salesforce. Like the original workbook, this calculator rounds the
            labels but uses the underlying 12.02454848× base and 9.210337781%
            discount rate.
          </p>
        </details>
      </div>
      <p>
        About 74% of my base enterprise value comes from what I assumed the
        business would be worth after year five. That’s why I’d rather show you
        the range than just the middle number.
      </p>
      <details className="proof">
        <summary>View my original Excel exhibit</summary>
        <img
          src={exhibit}
          loading="lazy"
          alt="Excel valuation excerpt. Enterprise value of $141,194.3 million with low, base and high values of $318.00, $362.41 and $406.81 per share."
        />
        <a href={exhibit} download="Thanh-Ho-Adobe-DCF.png">
          Download exhibit <Download size={16} />
        </a>
      </details>
      <small>
        IEOR E2261 · December 2026. Classroom assumptions and historical
        estimates for a course project. No live prices or investment advice.
      </small>
    </>
  )
}
function Swipe() {
  const [count, set] = useState(14)
  const [meals, setMeals] = useState(2)
  const out = useMemo(() => {
    let seed = 116,
      short = 0
    for (let t = 0; t < 2000; t++) {
      let have = count
      for (let d = 0; d < 28; d++) {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
        if (seed / 4294967296 < meals / 4) have--
      }
      if (have < 0) short++
    }
    return short
  }, [count, meals])
  return (
    <>
      <p>
        I could tell you how many swipes I had left. I couldn’t tell you whether
        I could afford another late-night trip to JJ’s. So I made a tracker for
        17 Columbia and Barnard meal plans.
      </p>
      <div className="lab">
        <div className="label">Try one week · 2,000 simulations</div>
        <div className="readout">
          <strong>{(out / 20).toFixed(1)}%</strong> chance of running short
        </div>
        <div className="line">
          <span>Swipes left</span>
          <span className="stepper">
            <button
              aria-label="One fewer swipe"
              disabled={count === 0}
              onClick={() => set(count - 1)}
            >
              <Minus size={15} />
            </button>
            {count}
            <button
              aria-label="One more swipe"
              disabled={count === 28}
              onClick={() => set(count + 1)}
            >
              <Plus size={15} />
            </button>
          </span>
        </div>
        <div className="line">
          <label htmlFor="pace">Average meals per day</label>
          <b>{meals.toFixed(1)}</b>
        </div>
        <input
          type="range"
          id="pace"
          value={meals}
          min={0}
          max={4}
          step=".1"
          onChange={(e) => setMeals(+e.target.value)}
        />
        <small>
          {out.toLocaleString('en-US')} of 2,000 simulated weeks used more than{' '}
          {count} swipes. This sample assumes four chances a day to eat, each
          with a {+(meals * 25).toFixed(1)}% probability.
        </small>
      </div>
      <h3>My favorite part</h3>
      <p>
        You can look up where to use Flex, Dining Dollars and swipes at 50
        places and services. No need to find out while standing at the register.
      </p>
    </>
  )
}
const menu = [
  ['Grilled cheese', ['bread', 'cheese', 'butter']],
  ['Peanut butter banana toast', ['bread', 'peanut butter', 'banana']],
  ['Cheese omelette', ['eggs', 'cheese', 'butter', 'salt', 'black pepper']],
  [
    'Tuna melt',
    ['canned tuna', 'bread', 'cheese', 'mayonnaise', 'black pepper'],
  ],
] as [string, string[]][]
function Pantry() {
  const [have, set] = useState(['bread', 'cheese'])
  const results = menu
    .map(([name, items]) => {
      const need = items.filter((i) => !have.includes(i))
      return { name, need, match: 1 - need.length / items.length }
    })
    .sort(
      (a, b) =>
        b.match - a.match ||
        a.need.length - b.need.length ||
        a.name.localeCompare(b.name),
    )
  return (
    <>
      <p>
        Every recipe online seemed to assume I had fresh herbs, an oven and a
        well-stocked kitchen. I was working with two slices of bread and a dorm
        fridge.
      </p>
      <div className="lab">
        <div className="label">Mini pantry · pick what you have</div>
        <div className="ingredients">
          {Array.from(new Set(menu.flatMap((m) => m[1]))).map((i) => (
            <button
              key={i}
              aria-pressed={have.includes(i)}
              onClick={() =>
                set(
                  have.includes(i) ? have.filter((x) => x !== i) : [...have, i],
                )
              }
            >
              {have.includes(i) ? <Check size={14} /> : <Plus size={14} />}
              {i}
            </button>
          ))}
        </div>
        {results.map((r) => (
          <div key={r.name} className="line">
            <span>
              {r.name}
              <small>
                {r.need.length
                  ? 'Missing ' + r.need.join(', ')
                  : 'You have everything!'}
              </small>
            </span>
            <b>{Math.round(r.match * 100)}%</b>
          </div>
        ))}
      </div>
      <p>
        The full app ranks 50 recipes by the fraction of ingredients you already
        have. If two recipes tie, the shorter shopping list wins. You can filter
        for microwave meals and skip cooking altogether, too.
      </p>
    </>
  )
}
export const work = [
  {
    name: 'SwipeWise',
    group: 'Apps',
    tags: 'React · TypeScript · Python',
    intro:
      'Will my meal swipes last until finals? I ran 2,000 simulations to find out.',
    url: 'https://swipewise-cu.netlify.app/',
    repo: 'swipewise',
    icon: CreditCard,
    detail: Swipe,
  },
  {
    name: 'QuantLab',
    group: 'Analysis',
    tags: 'Python · pandas · Streamlit',
    intro:
      'I tested a trading rule on five stocks. The first one gave me the wrong idea.',
    url: 'https://quantlab-qcapngq8bng6mfgexxdzh3.streamlit.app/',
    repo: 'quantlab',
    icon: ChartNoAxesCombined,
    detail: Quant,
  },
  {
    name: 'What Can I Cook?',
    group: 'Apps',
    tags: 'React · FastAPI · SQLite',
    intro: 'A recipe finder for the highly specific contents of a dorm fridge.',
    url: 'https://what-can-i-cook-29rx.onrender.com/',
    repo: 'what-can-i-cook',
    icon: Utensils,
    detail: Pantry,
  },
  {
    name: 'Adobe valuation',
    group: 'Analysis',
    tags: 'Excel · Financial modeling',
    intro:
      'How much can one cell in a spreadsheet change a five-year valuation?',
    icon: Sheet,
    detail: Adobe,
  },
]
function Cover({ id }: { id: number }) {
  if (id === 0)
    return (
      <span className="cover blue">
        <span className="swcard backcard" />
        <span className="swcard">
          <span className="swhead">
            <i>SwipeWise</i>
            <span className="scan">)))</span>
          </span>
          <span className="waveprint" />
          <span className="swbottom">
            <span className="chip" />
            <span>
              MEAL PLAN
              <br />
              2026 — 27
            </span>
          </span>
        </span>
      </span>
    )
  if (id === 1)
    return (
      <span className="cover wine">
        <span className="ticker">
          <i>QuantLab</i>
          <span>AAPL &nbsp; / &nbsp; 2018–19</span>
        </span>
        <Chart ticker="AAPL" cover />
        <span className="ticks">
          <span>JAN 18</span>
          <span>JUL 18</span>
          <span>JAN 19</span>
          <span>JUL 19</span>
          <span>DEC 19</span>
        </span>
      </span>
    )
  if (id === 2)
    return (
      <span className="cover yellow">
        <span className="recipe">
          <span className="rhead">KITCHEN NOTES &nbsp; / &nbsp; 03</span>
          <b>
            What can
            <br />I <i>cook?</i>
          </b>
          <span className="rcheck">☑ bread &nbsp; ☑ cheese</span>
        </span>
        <span className="egg">
          <span />
        </span>
      </span>
    )
  return (
    <span className="cover mint">
      <span className="paper">
        <span className="reporthead">ADBE &nbsp; / &nbsp; DEC 2026</span>
        <b>Adobe Inc.</b>
        <span className="cell">
          <span>Exit multiple</span>
          <span>Value / share</span>
        </span>
        {['318.00', '362.41', '406.81'].map((v, i) => (
          <span className="cell" key={v}>
            <span>{10 + i * 2}.0×</span>
            <span>${v}</span>
          </span>
        ))}
      </span>
    </span>
  )
}
export function Card({ id, open }: { id: number; open: () => void }) {
  const item = work[id]
  return (
    <button className="card" onClick={open} aria-label={'Explore ' + item.name}>
      <span aria-hidden="true">
        <Cover id={id} />
      </span>
      <span className="cardtitle">
        {item.name}
        <ArrowUpRight />
      </span>
      <span className="intro">{item.intro}</span>
      <span className="tags">{item.tags}</span>
    </button>
  )
}
export function Project({
  id,
  close,
  next,
}: {
  id: number
  close: () => void
  next: () => void
}) {
  const p = work[id],
    ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current!,
      prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    d.showModal()
    return () => {
      document.body.style.overflow = prev
      d.close()
    }
  }, [])
  useEffect(() => {
    ref.current!.scrollTop = 0
    ref.current?.querySelector('button')?.focus({ preventScroll: true })
  }, [id])
  return (
    <dialog
      ref={ref}
      onCancel={close}
      aria-labelledby="title"
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <article>
        <div className="dhead">
          <span className="label">
            <p.icon size={17} /> Project 0{id + 1} / Fall 2026
          </span>
          <button className="close" onClick={close} aria-label="Close project">
            <X size={18} />
          </button>
        </div>
        <h2 id="title">{p.name}</h2>
        <div className="tags">{p.tags}</div>
        {p.url && (
          <div className="links">
            <a href={p.url} target="_blank" rel="noreferrer">
              Live app <ArrowUpRight size={17} />
            </a>
            <a
              target="_blank"
              rel="noreferrer"
              href={'https://github.com/thanhngnho/' + p.repo}
            >
              <Github size={16} /> Code
            </a>
          </div>
        )}
        <p.detail />
        <button className="next" onClick={next}>
          Next project <ArrowRight size={18} />
        </button>
      </article>
    </dialog>
  )
}
