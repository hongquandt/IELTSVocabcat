import { useEffect, useRef, useState } from 'react'
import {
  Bookmark, Check, CheckCircle2, ChevronLeft, ChevronRight, CircleCheck, Ellipsis,
  List, RefreshCw, RotateCcw, Shuffle, Trash2, Volume2, X
} from 'lucide-react'
import { bandName, topics } from './library'

export function Band({ level }) {
  return <span className={'band band-' + level}>{bandName(level)}</span>
}

function AudioButton({ word, notify }) {
  function pronounce() {
    const unavailable = () => notify('Chưa có giọng đọc tiếng Anh. Hãy kiểm tra cài đặt giọng nói của thiết bị.')
    if (!window.speechSynthesis) return unavailable()
    window.speechSynthesis.cancel()
    const voice = new SpeechSynthesisUtterance(word.term)
    voice.lang = 'en-GB'
    voice.rate = 0.87
    voice.onerror = event => {
      if (!['canceled', 'interrupted'].includes(event.error)) unavailable()
    }
    window.speechSynthesis.speak(voice)
  }
  return <button className="icon speaker" aria-label={'Nghe ' + word.term} title="Nghe phát âm" onClick={pronounce}>
    <Volume2 size={19} />
  </button>
}

function SaveButton({ word, library }) {
  const saved = library.saved.includes(word.id)
  const label = saved ? 'Bỏ lưu' : 'Lưu từ'
  return <button className={'icon bookmark' + (saved ? ' active' : '')} title={label}
    aria-label={label + ' ' + word.term} aria-pressed={saved}
    onClick={() => library.mark('saved', word.id, !saved)}>
    <Bookmark size={19} fill={saved ? 'currentColor' : 'none'} />
  </button>
}

function UsageSource({ word }) {
  if (!word.source) return null
  const [name, url] = word.source
  return <small><a href={url} target="_blank" rel="noreferrer">Tra cách dùng · {name}</a></small>
}

function Example({ word }) {
  if (!word.example) return null
  const index = word.example.toLowerCase().indexOf(word.term.toLowerCase())
  const end = index + word.term.length
  return <p lang="en" className="example">
    {index < 0 ? word.example : <>
      {word.example.slice(0, index)}<b>{word.example.slice(index, end)}</b>{word.example.slice(end)}
    </>}
  </p>
}

function Options({ word, library, onDelete }) {
  const [open, setOpen] = useState(false)
  const trigger = useRef(null)
  const learned = library.learned.includes(word.id)
  useEffect(() => {
    if (!open) return
    function close(event) {
      if (!trigger.current?.contains(event.target)) setOpen(false)
    }
    function escape(event) {
      if (event.key !== 'Escape') return
      setOpen(false)
      trigger.current?.focus()
    }
    document.addEventListener('click', close)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('click', close)
      document.removeEventListener('keydown', escape)
    }
  }, [open])
  return <div className="more">
    <button className="icon" title="Tùy chọn" aria-label={'Tùy chọn ' + word.term}
      ref={trigger} aria-expanded={open} onClick={() => setOpen(!open)}>
      <Ellipsis size={21} />
    </button>
    {open && <div className="menu">
      <button onClick={() => library.mark('learned', word.id, !learned)}>
        <CircleCheck size={17} />{learned ? 'Bỏ đánh dấu thuộc' : 'Đánh dấu đã thuộc'}
      </button>
      <button className="delete" onClick={() => onDelete(word)}><Trash2 size={17} />Xóa từ</button>
    </div>}
  </div>
}

const pageSize = 10

export function WordList({ words, library, onDelete, notify, page, move }) {
  const pages = Math.ceil(words.length / pageSize)
  const current = Math.min(page, pages)
  const start = (current - 1) * pageSize
  return <div className="panel wordlist">
    <div className="row table-head">
      <span>Từ vựng</span><span>Nghĩa và ví dụ</span><span>Band</span>
    </div>
    {words.slice(start, start + pageSize).map(word =>
      <article className="row word" key={word.id}>
        <div className="pronunciation">
          <AudioButton word={word} notify={notify} />
          <div>
            <h3 lang="en">{word.term} {library.learned.includes(word.id) &&
              <CheckCircle2 size={15} color="#138861" aria-label="Đã thuộc" />}</h3>
            <div className="ipa">{word.ipa && <span>/{word.ipa}/</span>} {word.pos && <i>{word.pos}</i>}</div>
          </div>
        </div>
        <div className="definition">
          <div>{word.meaning}</div>
          <Example word={word} />
          <UsageSource word={word} />
        </div>
        <Band level={word.band} />
        <div className="row-actions">
          <SaveButton word={word} library={library} />
          <Options word={word} library={library} onDelete={onDelete} />
        </div>
      </article>)}
    <div className="spread list-footer">
      <span>{start + 1}–{Math.min(start + pageSize, words.length)} trong {words.length} từ</span>
      {pages > 1 && <div className="pager">
        <button className="icon" disabled={current === 1} aria-label="Trang trước" onClick={() => move(current - 1)}><ChevronLeft size={18} /></button>
        <select aria-label="Chuyển đến trang" value={current} onChange={event => move(Number(event.target.value))}>
          {Array.from({ length: pages }, (_, index) =>
            <option key={index} value={index + 1}>{index + 1} / {pages}</option>)}
        </select>
        <button className="icon" disabled={current === pages} aria-label="Trang sau" onClick={() => move(current + 1)}><ChevronRight size={18} /></button>
      </div>}
    </div>
  </div>
}

function shuffled(words) {
  const deck = [...words]
  for (let i = deck.length - 1; i > 0; i--) {
    const pick = Math.floor(Math.random() * (i + 1))
    const held = deck[i]
    deck[i] = deck[pick]
    deck[pick] = held
  }
  return deck
}

export function Flashcards({ words, library, notify, back }) {
  const [deck, setDeck] = useState(words)
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [missed, setMissed] = useState([])
  const word = deck[index]

  function restart(cards) {
    setDeck(cards)
    setIndex(0)
    setFlipped(false)
    setMissed([])
  }

  function answer(remembered) {
    library.mark('learned', word.id, remembered)
    if (!remembered) setMissed([...missed, word])
    setIndex(index + 1)
    setFlipped(false)
  }

  if (!word) return <section className="panel finished">
    <CheckCircle2 size={44} color="#168966" />
    <h2>Hoàn thành lượt học!</h2>
    <p>Bạn đã nhớ {deck.length - missed.length}/{deck.length} từ.</p>
    <div className="study-buttons">
      {missed.length > 0 && <button className="primary" onClick={() => restart(missed)}>Ôn lại {missed.length} từ</button>}
      <button className="outline" onClick={() => restart(words)}><RotateCcw size={17} />Học lại</button>
      <button className="outline" onClick={back}><List size={17} />Danh sách</button>
    </div>
  </section>

  return <section className="panel flash">
    <div className="spread">
      <strong>Thẻ {index + 1} / {deck.length}</strong>
      <button className="quiet" onClick={() => {
        setDeck([...deck.slice(0, index), ...shuffled(deck.slice(index))])
        setFlipped(false)
      }} disabled={deck.length - index < 2}><Shuffle size={16} />Trộn thẻ</button>
    </div>
    <progress value={index} max={deck.length} aria-label="Tiến độ lượt học" />
    <div className="card">
      <div className="spread">
        <div className="tags"><Band level={word.band} />{topics[word.topic].name}</div>
        <SaveButton library={library} word={word} />
      </div>
      <button className="flip" onClick={() => setFlipped(!flipped)} aria-label="Lật thẻ">
        <div className="card-copy" key={word.id + flipped}>
          {flipped ? <>
            <span lang="en">{word.term} {word.pos}</span>
            <h2>{word.meaning}</h2>
            <Example word={word} />
          </> : <>
            <h2 lang="en">{word.term}</h2>
            <div className="ipa">{word.ipa && '/' + word.ipa + '/'} <i>{word.pos}</i></div>
          </>}
        </div>
        <span className="flip-hint"><RefreshCw size={15} />Nhấn để lật thẻ</span>
      </button>
      <AudioButton word={word} notify={notify} />
    </div>
    {flipped && <UsageSource word={word} />}
    <div className="study-buttons">
      <button className="outline" onClick={() => answer(false)}><X size={18} />Chưa nhớ</button>
      <button className="primary" onClick={() => answer(true)}><Check size={18} />Đã thuộc</button>
    </div>
  </section>
}
