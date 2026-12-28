import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft, ArrowRight, BookOpenText, Check, CheckCircle2, ChevronLeft,
  ChevronRight, CircleX, ExternalLink, Highlighter, ListChecks, RotateCcw,
  ScanText, SearchCheck, Target
} from 'lucide-react'
import readingCat from './reading-cat.png'
import { factLessons, headingLessons } from './readingLessons'
import './reading.css'

const games = [
  {
    name: 'True / False / Not Given', icon: SearchCheck, lessons: factLessons,
    goal: 'Săn bằng chứng', tip: 'Đối chiếu từng nhận định với bài đọc. Chọn Not Given khi bài chưa đủ dữ kiện để kết luận.'
  },
  {
    name: 'Matching Headings', icon: ScanText, lessons: headingLessons,
    goal: 'Ghép tiêu đề', tip: 'Chọn tiêu đề bao quát ý chính của từng đoạn. Mỗi tiêu đề dùng một lần và có hai tiêu đề thừa.'
  }
]
const lessons = games.flatMap(game => game.lessons)
const levels = ['Khởi động', 'Tăng tốc', 'Thử thách']
const verdicts = ['True', 'False', 'Not Given']
const roman = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii']
const letter = index => String.fromCharCode(65 + index)
const storageKey = id => 'vocacat.reading.v1.' + id
const locationFor = lesson => '#reading/' + lesson.id

function fresh(lesson) {
  return {
    round: lesson.questions.map((_, i) => i),
    index: 0, answers: {}, notes: {}, submitted: false
  }
}

function readRecord(lesson) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey(lesson.id)))
    if (saved?.round?.length && saved.round.includes(saved.index) &&
        saved.round.every(i => Number.isInteger(i) && lesson.questions[i]) &&
        saved.answers && saved.notes) return saved
  } catch {
    // A blocked storage area should still allow a practice session.
  }
  return fresh(lesson)
}

function LessonHub({ records, level, setLevel }) {
  const complete = lessons.filter(lesson => records[lesson.id].first != null).length
  return <>
    <div className="banner reading-banner">
      <div>
        <h1>Reading <em>IELTS</em></h1>
        <div className="stats">
          <span><BookOpenText />{lessons.length} bài đọc</span>
          <span><ListChecks />{lessons.reduce((count, lesson) => count + lesson.questions.length, 0)} câu hỏi</span>
          <span><CheckCircle2 />{complete}/{lessons.length} hoàn thành</span>
        </div>
      </div>
      <img src={readingCat} alt="" />
    </div>
    <div className="level-filter" role="group" aria-label="Lọc bài đọc theo độ khó">
      {['Tất cả', ...levels].map((label, i) =>
        <button key={label} aria-pressed={level === i - 1} onClick={() => setLevel(i - 1)}>{label}</button>)}
    </div>
    <div className="game-grid">
      {games.map(({ name, icon: Icon, goal, tip, lessons: group }) =>
        <section key={name} className="game panel">
          <div className="game-title">
            <span className="game-icon"><Icon size={26} /></span>
            <div><strong>{goal}</strong><h2 lang="en">{name}</h2></div>
          </div>
          <p>{tip}</p>
          {group.filter(lesson => level === -1 || lesson.level === level).map(lesson => {
            const record = records[lesson.id]
            const answered = record.round.filter(q => record.answers[q] != null).length
            const total = lesson.questions.length
            const count = lesson.paragraphs.flat().join(' ').split(/\s+/).length
            const started = answered > 0 || record.original || record.first != null
            return <a className="lesson-link" key={lesson.id} href={locationFor(lesson)}>
              <div>
                <small>{levels[lesson.level]} · {count} từ · {total} câu</small>
                <h3 lang="en">{lesson.title}</h3>
                <span>{lesson.focus}</span>
                {record.first != null && <p className="score-line">Lần đầu {record.first}/{total} · Tốt nhất {record.best}/{total}</p>}
              </div>
              <b>{record.submitted ? 'Xem lại' : started ? 'Tiếp tục' : 'Bắt đầu'} <ChevronRight size={16} /></b>
            </a>
          })}
        </section>)}
    </div>
    <div className="reading-links">
      <span>VocaCat biên soạn tình huống giả định theo dạng IELTS Academic. Hãy trả lời dựa trên bài đọc.</span>
      <a href="https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test" target="_blank" rel="noreferrer">Bài mẫu IELTS <ExternalLink size={14} /></a>
      <a href="https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic/reading" target="_blank" rel="noreferrer">British Council <ExternalLink size={14} /></a>
    </div>
  </>
}

function Passage({ lesson, record, mark }) {
  const { index, submitted, notes } = record
  const question = lesson.questions[index]
  const headings = Boolean(lesson.headings)
  const [paragraph, sentence] = headings ? [index, question.line] : question.evidence
  const reader = useRef(null)

  useEffect(() => {
    const box = reader.current
    const target = box.querySelector('.evidence') ?? box.querySelector('.active-paragraph') ?? box.querySelector('.marked')
    if (target) {
      const offset = target.getBoundingClientRect().top - box.getBoundingClientRect().top
      box.scrollTop += offset - (submitted ? box.clientHeight / 3 : 18)
    }
  }, [index, submitted])

  return <section className="panel passage">
    <div className="passage-bar">
      {submitted ? <><Highlighter />{question.answer === 'Not Given' ? 'Thông tin liên quan' : 'Căn cứ trong bài'} · Đoạn {letter(paragraph)}</>
        : headings ? <><BookOpenText />Tìm ý chính của đoạn {letter(index)}</>
          : <><Highlighter />Chạm một câu để đánh dấu căn cứ (tùy chọn).</>}
    </div>
    <div className="passage-text" lang="en" tabIndex={0} ref={reader} aria-label={lesson.title}>
      {lesson.paragraphs.map((lines, p) =>
        <div key={p} className={headings && index === p ? 'paragraph active-paragraph' : 'paragraph'}>
          <strong>{letter(p)}</strong>
          <div>{lines.map((line, n) => {
            const selected = notes[index] === p + '-' + n
            if (submitted && paragraph === p && sentence === n) return <mark className="evidence" key={n}>{line} </mark>
            if (headings || submitted) return <span key={n}>{line} </span>
            const toggle = () => mark(selected ? null : p + '-' + n)
            return <span key={n}><span role="button" tabIndex={0} className={selected ? 'marked' : ''} aria-pressed={selected}
              onKeyDown={event => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  toggle()
                }
              }} onClick={toggle}>{line}</span> </span>
          })}</div>
        </div>
      )}
    </div>
  </section>
}

function Options({ lesson, record, choose }) {
  const { answers, index } = record
  const headings = lesson.headings
  const options = headings ?? verdicts
  return <div className={headings ? 'options heading-options' : 'options'}>
    {options.map((choice, i) => {
      const value = headings ? i : choice
      const selected = answers[index] === value
      const owner = headings ? lesson.questions.findIndex((_, q) => answers[q] === value && q !== index) : -1
      return <button key={choice} aria-pressed={selected} disabled={owner !== -1}
        onClick={() => choose(selected ? null : value)}>
        {headings && <strong>{roman[i]}</strong>}
        <span lang="en">{choice}</span>
        {owner !== -1 && <small>Đoạn {letter(owner)}</small>}
        {selected && <Check size={16} />}
      </button>
    })}
  </div>
}

function Explanation({ lesson, record }) {
  const { index, answers, notes } = record
  const question = lesson.questions[index]
  const answer = answers[index]
  const correct = question.answer === answer
  const format = value => lesson.headings ? roman[value] + '. ' + lesson.headings[value] : value
  const [p, n] = notes[index]?.split('-').map(Number) ?? []
  const selectedLine = lesson.paragraphs[p]?.[n]
  const [paragraph, sentence] = question.evidence ?? [index, question.line]

  return <div className="explanation" aria-live="polite">
    <div className={correct ? 'right' : 'wrong'}>
      {correct ? <CheckCircle2 size={19} /> : <CircleX size={19} />}
      {correct ? 'Chính xác' : 'Cần xem lại'}
    </div>
    {!correct && <p>Bạn chọn <strong lang="en">{format(answer)}</strong></p>}
    <p>Đáp án <strong lang="en">{format(question.answer)}</strong></p>
    <blockquote lang="en">{lesson.paragraphs[paragraph][sentence]}</blockquote>
    <p>{question.why}</p>
    {selectedLine && <details>
      <summary>Câu bạn đánh dấu</summary><p lang="en">{selectedLine}</p>
    </details>}
  </div>
}

function Result({ lesson, record, missed, restart, restore }) {
  const total = lesson.questions.length
  const { round, answers } = record
  const retry = Boolean(record.original)
  const group = lesson.headings ? headingLessons : factLessons
  const next = group[group.indexOf(lesson) + 1]
  const confused = missed.some(i =>
    [answers[i], lesson.questions[i].answer].includes('False') &&
    [answers[i], lesson.questions[i].answer].includes('Not Given'))
  let tip = 'Đọc lại câu được tô màu và xác định từ nào đã được diễn đạt lại.'
  if (lesson.headings) tip = 'Tóm tắt mỗi đoạn trong một câu. Loại tiêu đề chỉ diễn tả một ví dụ hoặc ý bị bác bỏ.'
  if (confused) tip = 'Bạn còn nhầm False và Not Given. Hãy thử tìm chi tiết bác bỏ nhận định. Nếu bài không xác nhận cũng không bác bỏ, chọn Not Given.'
  if (!missed.length) tip = 'Thử giải thích từng đáp án bằng lời của bạn trước khi chuyển bài.'
  return <section className="result-strip panel">
    <div>
      <h2>{retry ? 'Ôn câu sai' : 'Kết quả'} · {round.length - missed.length}/{round.length} câu đúng</h2>
      <p>{tip}</p>
      <small>Lần đầu {record.first}/{total} · Tốt nhất {record.best}/{total} · Chỉ tính lượt làm cả bài</small>
    </div>
    <div className="result-actions">
      {missed.length > 0 && <button className="primary" onClick={() => restart(missed)}>Ôn {missed.length} câu sai</button>}
      {retry && <button className="outline" onClick={restore}>Xem lại bài gốc</button>}
      <button className="outline" onClick={() => restart()}><RotateCcw size={16} />Làm lại bài</button>
      {!missed.length && <a className="primary" href={next ? locationFor(next) : '#reading'}>
        {next ? 'Bài tiếp theo' : 'Chọn bài khác'}<ArrowRight size={16} />
      </a>}
    </div>
  </section>
}

function Exercise({ lesson, record, save }) {
  const { round, answers, index, submitted, notes } = record
  const headings = Boolean(lesson.headings)
  const question = lesson.questions[index]
  const position = round.indexOf(index)
  const grid = useRef(null)
  const count = round.filter(i => answers[i] != null).length
  const missed = round.filter(i => answers[i] !== lesson.questions[i].answer)
  const score = round.length - missed.length
  const nextBlank = [...round.slice(position + 1), ...round.slice(0, position)].find(i => answers[i] == null)

  function jump(i) {
    save({ ...record, index: i })
    if (grid.current.getBoundingClientRect().top < 0) {
      grid.current.scrollIntoView({ block: 'start' })
    }
  }

  function submit() {
    if (submitted || count !== round.length) return
    const graded = { ...record, submitted: true, index: missed[0] ?? round[0] }
    if (!record.original) {
      graded.first = record.first ?? score
      graded.best = Math.max(record.best ?? 0, score)
    }
    save(graded)
    window.scrollTo(0, 0)
  }

  function restart(retry) {
    const next = { ...fresh(lesson), first: record.first, best: record.best }
    if (retry) {
      next.original = record.original ?? record
      next.round = retry
      next.index = retry[0]
      // Keep correct headings reserved across consecutive rounds of corrections.
      next.answers = { ...answers }
      for (const i of retry) delete next.answers[i]
    }
    save(next)
    window.scrollTo(0, 0)
  }

  return <>
    <div className="lesson-top">
      <a href="#reading"><ArrowLeft size={17} />Chọn bài</a>
      <span>{headings ? games[1].name : games[0].name}</span>
    </div>
    <h1 className="lesson-title" lang="en">{lesson.title}</h1>
    {submitted && <Result {...{ lesson, record, missed, restart }} restore={() => save(record.original)} />}
    <div className="reader-grid" ref={grid}>
      <Passage lesson={lesson} record={record}
        mark={line => save({ ...record, notes: { ...notes, [index]: line } })} />
      <section className="panel questions">
        <div className="spread">
          <b>{submitted ? 'Lời giải' : record.original ? 'Ôn câu sai' : 'Phiếu trả lời'}</b>
          <small>{submitted ? score + '/' + round.length + ' đúng' : count + '/' + round.length + ' đã chọn'}</small>
        </div>
        <div className="question-tabs">
          {round.map(i => {
            const correct = !missed.includes(i)
            const status = submitted ? (correct ? 'đúng' : 'sai') : answers[i] != null ? 'đã chọn' : 'chưa chọn'
            return <button key={i} aria-current={i === index ? 'step' : undefined}
              aria-label={(headings ? 'Đoạn ' + letter(i) : 'Câu ' + (i + 1)) + ', ' + status}
              className={submitted ? (correct ? 'hit' : 'miss') : answers[i] != null ? 'answered' : ''}
              onClick={() => jump(i)}>
              {headings ? letter(i) : i + 1}
              {submitted && (correct ? <Check size={13} /> : <CircleX size={13} />)}
            </button>
          })}
        </div>
        <div aria-live="polite" className="prompt">
          {headings ? <h3>Tiêu đề cho đoạn {letter(index)}</h3>
            : <><strong>Nhận định {index + 1}</strong><h3 lang="en">{question.prompt}</h3></>}
        </div>
        {submitted ? <Explanation {...{ lesson, record }} /> : <>
          <p className="hint">{headings
            ? 'Mỗi tiêu đề dùng một lần. Chạm lại lựa chọn để bỏ ghép.'
            : 'True nếu đúng với bài, False nếu trái với bài, Not Given nếu chưa đủ thông tin.'}</p>
          <Options lesson={lesson} record={record} choose={value => save({ ...record, answers: { ...answers, [index]: value } })} />
        </>}
        <div className="exercise-actions">
          <button className="outline" disabled={position === 0} onClick={() => jump(round[position - 1])}>
            <ChevronLeft size={16} />Trước
          </button>
          {!submitted && count === round.length ? <button className="primary" onClick={submit}>Chấm bài <Target size={17} /></button>
            : position + 1 < round.length ? <button className="primary" onClick={() => jump(round[position + 1])}>
              Tiếp <ChevronRight size={16} />
            </button> : nextBlank != null ? <button className="primary" onClick={() => jump(nextBlank)}>Câu còn trống</button>
              : submitted && <a href="#reading" className="outline">Chọn bài</a>}
        </div>
      </section>
    </div>
  </>
}

export default function Reading({ route }) {
  const [level, setLevel] = useState(-1)
  const [records, setRecords] = useState(() => Object.fromEntries(lessons.map(lesson => [lesson.id, readRecord(lesson)])))
  const [error, setError] = useState(false)
  const lesson = lessons.find(item => locationFor(item) === route)
  useEffect(() => { window.scrollTo(0, 0) }, [route])

  function save(next) {
    setRecords(old => ({ ...old, [lesson.id]: next }))
    try {
      localStorage.setItem(storageKey(lesson.id), JSON.stringify(next))
      setError(false)
    } catch {
      setError(true)
    }
  }

  return <main className="container reading">
    {error && <p role="alert" className="error">Trình duyệt không thể lưu tiến độ. Hãy hoàn thành bài trước khi rời mục Reading.</p>}
    {lesson ? <Exercise key={lesson.id} lesson={lesson} record={records[lesson.id]} save={save} />
      : <LessonHub records={records} level={level} setLevel={setLevel} />}
  </main>
}
