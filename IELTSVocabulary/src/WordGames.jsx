import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Cat, Link2, RotateCcw, Search } from 'lucide-react'
import { Dialog } from './Dialogs'
import wordData from './wordChainWords.txt?raw'
import wordCopyright from './wordChainCopyright.txt?raw'
import { normalize } from './library'

export function DeckBuilder({ words, close, create }) {
  const [name, setName] = useState('')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(new Set())
  const search = normalize(query)
  const visible = words.filter(word => [word.term, word.meaning].some(value => normalize(value).includes(search)))

  function toggle(id) {
    setSelected(previous => {
      const next = new Set(previous)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function submit(event) {
    event.preventDefault()
    if (!name.trim() || !selected.size) return
    create({ id: crypto.randomUUID?.() ?? String(Date.now()), name: name.trim(), ids: [...selected] })
  }

  return <Dialog title="Tạo bộ flashcard" close={close}>
    <form onSubmit={submit}>
      <label>Tên bộ thẻ<input value={name} maxLength={80} required placeholder="Ví dụ: Từ khó tuần này"
        onChange={e => setName(e.target.value)} /></label>
      <label>Tìm trong từ đã lưu<input type="search" value={query} onChange={e => setQuery(e.target.value)} /></label>
      <div className="deck-checks" role="group" aria-label="Chọn từ đưa vào bộ thẻ">
        {visible.map(word => <label key={word.id}>
          <input type="checkbox" checked={selected.has(word.id)} onChange={() => toggle(word.id)} />
          <span><strong lang="en">{word.term}</strong><small>{word.meaning}</small></span>
        </label>)}
        {!visible.length && <p>Không tìm thấy từ phù hợp.</p>}
      </div>
      <div className="spread"><span>Đã chọn {selected.size} từ</span>
        <button className="primary" disabled={!name.trim() || !selected.size}>Tạo và học <ArrowRight size={16} /></button></div>
    </form>
  </Dialog>
}

const everyday = `
apple ant air arm art animal actor ankle apron arrow autumn aunt avocado airplane answer axe alphabet album angel alarm
ball banana bear book boat bird bed bat box bank beach bread bridge blue bus bee boot baby bowl black boy bag butter
cat car cake cup coat cow cold city cloud class clock corn coin chef chair child cheese camel candle cherry circle
dog desk door duck day dark dream dress drum drink dove deer deep dance dish donkey dragon dry dust diamond
egg ear eye end eel eagle earth echo easy east edge elk elf empty engine elephant evening example exit envelope
fish fan farm food fox fork frog face foot fire film flag fruit field flower forest friend family fly feather fence floor
goat game gate girl gold gift glue grass glass grape green gray garden giant glove grain goose gym guitar
hat hen hot hill hand head home hope hair hero horse honey house heart hill happy human hammer hotel hour
ice ink ill inn iron item icon idea inch inchworm iris island ivory igloo insect image inside invite icebox
jar jam jaw jet job jog joy joke join jazz jelly jeans juice jump jungle jacket judge journey jewel
key kid kit kite kiwi knee kick king kind keep know kitten kettle knife knot koala kayak keyboard
leg lip log lid low law lake lamp land leaf lime lion line list lift light lemon learn letter ladder lunch
map mat man mug mud moon milk meal meat mint mask mail meal mouse music mango monkey mirror mountain mother mouth
net nut nap new nod now nail nose neck nest neat need near nine north night nurse noise note novel noodle
oak oar odd oil old one owl own oval oven over open only once onion ocean otter olive opera orange oxygen
pen pet pan pig pin pot pie pear pink pine pond park post port path pool play plum peach plane plant pencil piano planet panda
quiz quit quite queen quiet quilt quill quest quick quartz queue quote question quality quarter quail
rat red row run rug raw rain ring road roof room root rose rice rich ride rock rope rail reed rest rabbit river robot radio ruler raven
sun sky sea sit sad six saw sand seed seat seal salt sail shoe ship silk soap sock soft snow song soup star stop shop sheep snake stone sugar school spoon smile
tea ten top toe toy tap tie tin tall tail team tent time town tree twin tray tiny tool tuna tiger train table tooth toast truck turtle ticket travel
use urn unit undo upon ugly urge user uncle under urban union usual upper upset until unique useful uniform universe umbrella
van vat vet vow vase vast vein verb very vest view vine vote voice value video visit vivid violin violet village valley
web wet wax win war way wolf wood wall walk warm wave west well week wing wind wish wire wise word work world water watch wheel whale window winter woman
xray xenon xylophone xylem xylitol
yak yam yap yaw yay yes yet yolk yawn year yell yoga yoyo yarn yard young youth yellow yeast yesterday yogurt yoghurt
zoo zip zap zest zero zone zinc zoom zebra zipper zigzag zombie zodiac
`.trim().split(/\s+/)

// wordlist-english 1.2.1, SCOWL levels 10–60. The first line contains levels 10–20.
const [commonLine, extendedLine] = wordData.trim().split(/\r?\n/)
const preferred = new Set([...everyday, ...commonLine.split(' ')])
const baseWords = [...preferred, ...extendedLine.split(' ')]

export function WordChain({ words }) {
  const { dictionary, byLetter } = useMemo(() => {
    const dictionary = new Set(baseWords)
    for (const { term } of words) {
      const word = term.trim().toLowerCase()
      if (/^[a-z]+$/.test(word)) dictionary.add(word)
    }
    const byLetter = new Map()
    for (const word of dictionary) {
      if (!byLetter.has(word[0])) byLetter.set(word[0], [])
      byLetter.get(word[0]).push(word)
    }
    return { dictionary, byLetter }
  }, [words])
  const [history, setHistory] = useState([])
  const [input, setInput] = useState('')
  const [feedback, setFeedback] = useState('')
  const [result, setResult] = useState('')
  const inputRef = useRef(null)
  const log = useRef(null)
  const last = history.at(-1)?.term.at(-1) || ''
  const used = new Set(history.map(turn => turn.term))

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [history])

  function send(event) {
    event.preventDefault()
    if (result) return
    const term = input.trim().toLowerCase()
    if (!/^[a-z]+$/.test(term)) return setFeedback('Nhập một từ tiếng Anh chỉ gồm chữ cái A–Z.')
    if (last && term[0] !== last) return setFeedback('Từ tiếp theo cần bắt đầu bằng chữ ' + last.toUpperCase() + '.')
    if (used.has(term)) return setFeedback('Từ này đã xuất hiện trong ván. Hãy thử từ khác.')
    if (!dictionary.has(term)) return setFeedback('Từ này chưa có trong kho trò chơi. Bạn có thể dùng gợi ý.')
    const next = [...history, { author: 'Bạn', term }]
    const taken = new Set([...used, term])
    const choices = byLetter.get(term.at(-1)).filter(word => !taken.has(word))
    const counts = new Map([...byLetter].map(([letter, list]) => [letter, list.length]))
    for (const word of taken) counts.set(word[0], counts.get(word[0]) - 1)
    const playable = choices.filter(word => counts.get(word.at(-1)) > Number(word[0] === word.at(-1)))
    if (!choices.length) setResult('Bạn thắng! Mèo đã hết từ để nối.')
    else {
      const candidates = playable.length ? playable : choices
      const familiar = candidates.filter(word => preferred.has(word))
      const pool = familiar.length ? familiar : candidates
      next.push({ author: 'Mèo', term: pool[Math.floor(Math.random() * pool.length)] })
      if (!playable.length) setResult('Hết từ để nối sau lượt của Mèo. Ván chơi kết thúc.')
    }
    setHistory(next)
    setInput('')
    setFeedback('')
    inputRef.current?.focus()
  }

  function restart() {
    setHistory([])
    setInput('')
    setFeedback('')
    setResult('')
    inputRef.current?.focus()
  }

  return <main className="container chain-page">
    <div className="banner"><div><h1>Nối từ <em>tiếng Anh</em></h1>
      <p>Chữ cuối của từ trước là chữ đầu của từ sau. Mỗi từ chỉ dùng một lần.</p></div><Link2 size={48} /></div>
    <section className="panel chain-panel">
      <div className="spread"><h2><Cat size={22} /> Chơi với Mèo</h2>
        <button className="quiet" onClick={restart}><RotateCcw size={16} />Chơi lại</button></div>
      <div className="chain-log" role="log" aria-label="Lịch sử nối từ" ref={log}>
        {!history.length && <p className="chain-empty">Bạn đi trước. Hãy thử <b lang="en">apple</b> để bắt đầu.</p>}
        {history.map(({ author, term }) => <div key={term} className={'chain-turn ' + (author === 'Bạn' ? 'mine' : '')}>
          <small>{author}</small><strong lang="en">{term.slice(0,-1)}<em>{term.at(-1)}</em></strong></div>)}
      </div>
      {result ? <p role="status">{result}</p> : <form onSubmit={send}>
        <label htmlFor="chain-input">{last ? 'Đến lượt bạn · Bắt đầu bằng ' + last.toUpperCase() : 'Từ đầu tiên của bạn'}</label>
        <div className="chain-input"><input id="chain-input" ref={inputRef} value={input} spellCheck={false} autoComplete="off"
          placeholder="Nhập một từ tiếng Anh" onChange={e => { setInput(e.target.value); setFeedback('') }} />
          <button className="primary">Gửi <ArrowRight size={16} /></button></div>
        <div className="chain-help"><span role="status">{feedback}</span>
          <button type="button" className="quiet" onClick={() => {
            const available = (last ? byLetter.get(last) : [...preferred]).filter(word => !used.has(word))
            const familiar = available.filter(word => preferred.has(word))
            const options = familiar.length ? familiar : available
            setFeedback('Thử từ “' + options[Math.floor(Math.random() * options.length)] + '”.')
          }}><Search size={15} />Gợi ý</button></div>
      </form>}
      <details style={{ marginTop: 16 }}><summary>Nguồn từ điển · {dictionary.size.toLocaleString('vi-VN')} từ và dạng từ</summary>
        <p>SCOWL qua wordlist-english 1.2.1, kết hợp với từ vựng VocaCat.</p>
        <pre style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', maxHeight: 180, overflow: 'auto' }}>{wordCopyright}</pre>
      </details>
    </section>
  </main>
}
