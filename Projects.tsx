import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowUpRight,
  ArrowRight,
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
import reportFile from './Adobe-valuation.pdf?inline'

function ReportLink() {
  const offline = location.protocol === 'file:'
  const name = 'Adobe-valuation.pdf'
  return (
    <a
      className="report"
      href={offline ? reportFile : './' + name + '?v=full'}
      aria-label="Read my full Adobe report (PDF, 8 pages)"
      download={offline ? name : undefined}
      target={offline ? undefined : '_blank'}
      rel="noreferrer"
    >
      Full report{' '}
      {offline ? <Download size={14} /> : <ArrowUpRight size={15} />}
    </a>
  )
}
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
        My backtest buys when the 4-week average is above the 12-week average
        and moves to cash otherwise. It trades at the next weekly close and
        charges 0.1% per trade.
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
        I built a five-year model for my accounting and finance class. Try
        changing the exit multiple to see how much it affects my estimate.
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
          <span>Discounted terminal value</span>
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
        In my base case, 73.6% of the enterprise value comes from the years
        beyond my forecast. That’s why changing this one assumption moves the
        result so much.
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
        If two recipes tie, the shorter shopping list wins. In the full app you
        can also filter by what equipment you have.
      </p>
    </>
  )
}

export const work = [
  {
    name: 'SwipeWise',
    slug: 'swipewise',
    tags: 'React · TypeScript · Python',
    intro:
      'I ran 2,000 simulations to see if my meal swipes would last until finals.',
    url: 'https://swipewise-cu.netlify.app/',
    repo: 'swipewise',
    icon: CreditCard,
    detail: Swipe,
  },
  {
    name: 'QuantLab',
    slug: 'quantlab',
    tags: 'Python · pandas · Streamlit',
    intro: 'I tested a trading rule against buy-and-hold on five stocks.',
    url: 'https://quantlab-qcapngq8bng6mfgexxdzh3.streamlit.app/',
    repo: 'quantlab',
    icon: ChartNoAxesCombined,
    detail: Quant,
  },
  {
    name: 'Adobe valuation',
    slug: 'adobe',
    tags: 'Excel · Financial modeling',
    intro:
      'Changing one assumption in my model moved Adobe’s value by $89 a share.',
    icon: Sheet,
    detail: Adobe,
  },
  {
    name: 'What Can I Cook?',
    slug: 'what-can-i-cook',
    tags: 'React · FastAPI · SQLite',
    intro:
      'Tell me what’s left in your dorm fridge and I’ll find you a recipe.',
    url: 'https://what-can-i-cook-29rx.onrender.com/',
    repo: 'what-can-i-cook',
    icon: Utensils,
    detail: Pantry,
  },
]

function Links({ id }: { id: number }) {
  const p = work[id]
  return (
    <div className="links">
      {p.url ? (
        <>
          <a href={p.url} target="_blank" rel="noreferrer">
            Live app <ArrowUpRight size={14} />
          </a>
          <a
            href={'https://github.com/thanhngnho/' + p.repo}
            target="_blank"
            rel="noreferrer"
          >
            Code <ArrowUpRight size={14} />
          </a>
        </>
      ) : (
        <ReportLink />
      )}
    </div>
  )
}
function Illustration({ id }: { id: number }) {
  const slug = work[id].slug
  return (
    <span aria-hidden="true" className={'mini ' + slug}>
      {slug === 'swipewise' && (
        <span className="swipe">
          <i>SwipeWise</i>
          <span className="chip" />
        </span>
      )}
      {slug === 'quantlab' && <Chart ticker="AAPL" cover />}
      {slug === 'adobe' && (
        <span className="paper">
          <b>ADBE</b>
          <i />
          <i />
          <i />
        </span>
      )}
      {slug === 'what-can-i-cook' && (
        <span className="egg">
          <i />
        </span>
      )}
    </span>
  )
}
export function Card({ id, open }: { id: number; open: () => void }) {
  const item = work[id]
  return (
    <div className="project">
      <Illustration id={id} />
      <div className="description">
        <h3>
          <button
            className="projectTitle"
            onClick={open}
            aria-haspopup="dialog"
            aria-label={'Explore ' + item.name}
          >
            {item.name}
          </button>
        </h3>
        <p>{item.intro}</p>
      </div>
      <div className="rowActions">
        <Links id={id} />
        <button
          className="demo"
          onClick={open}
          aria-haspopup="dialog"
          aria-label={'Try ' + item.name + ' demo'}
        >
          Try it <ArrowRight size={15} />
        </button>
      </div>
    </div>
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
  useLayoutEffect(() => {
    const d = ref.current!,
      prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    d.showModal()
    return () => {
      document.body.style.overflow = prev
      d.close()
    }
  }, [])
  useLayoutEffect(() => {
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
            <p.icon size={17} /> {p.tags}
          </span>
          <button className="close" onClick={close} aria-label="Close project">
            <X size={18} />
          </button>
        </div>
        <h2 id="title">{p.name}</h2>

        <Links id={id} />
        <p.detail />
        <button className="next" onClick={next}>
          Next project <ArrowRight size={18} />
        </button>
      </article>
    </dialog>
  )
}
