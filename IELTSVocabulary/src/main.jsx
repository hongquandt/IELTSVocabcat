import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  BookOpen, Bookmark, Cat, CheckCircle2, ChevronDown, FileText, Layers,
  LayoutGrid, LibraryBig, List, Plus, Search, SearchX, Shapes, TextSearch, X
} from 'lucide-react'
import '@fontsource/be-vietnam-pro/400.css'
import '@fontsource/be-vietnam-pro/500.css'
import '@fontsource/be-vietnam-pro/600.css'
import '@fontsource/be-vietnam-pro/700.css'
import '@fontsource/be-vietnam-pro/800.css'
import './styles.css'
import readingCat from './reading-cat.png'
import { bands, bandName, normalize, topics, useLibrary } from './library'
import { Flashcards, WordList } from './Study'
import { AddForm, ConfirmDelete, Sources } from './Dialogs'
import Reading from './Reading'
import { DeckBuilder, WordChain } from './WordGames'
import { GraduationCap, Link2, Mic } from 'lucide-react'
import Speaking from './Speaking'
import './wordGames.css'

const sections = [
  { id: 'library', name: 'Thư viện', icon: BookOpen },
  { id: 'study', name: 'Flashcard', icon: Layers },
  { id: 'saved', name: 'Đã lưu', icon: Bookmark },
  { id: 'ielts', name: 'Luyện IELTS', icon: GraduationCap },
  { id: 'chain', name: 'Nối từ', icon: Link2 }
]
const topicEntries = Object.entries(topics)
const fullLibrary = { mode: 'library' }

function Header({ view, navigate, add }) {
  return <header>
    <div className="container header-inner">
      <button className="logo" onClick={() => navigate('library', true)} aria-label="VocaCat - Trang chủ">
        <Cat size={36} strokeWidth={2.1} fill="#ffaf53" />
        <span>Voca<em>Cat</em></span>
      </button>
      <nav aria-label="Điều hướng chính">
        {sections.map(({ id, icon: Icon, name }) =>
          <button key={id} aria-current={view === id ? 'page' : undefined} onClick={() => navigate(id)}>
            <Icon size={19} />{name}
          </button>
        )}
      </nav>
      <button className="primary add" onClick={add}><Plus size={20} strokeWidth={2.3} />Thêm từ</button>
    </div>
  </header>
}

function Banner({ library, view }) {
  const subjectCount = new Set(library.words.map(word => word.topic)).size
  return <div className="banner">
    <div>
      <h1>{view === 'saved' ? 'Từ đã lưu' : view === 'study' ? 'Flashcard' : 'Từ vựng'} <em>IELTS</em></h1>
      <div className="stats">
        <span><LibraryBig />{library.words.length} từ vựng</span>
        <span><Shapes />{subjectCount} chủ đề</span>
        <span><CheckCircle2 />{library.learned.length} đã thuộc</span>
      </div>
    </div>
    <img src={readingCat} alt="" />
  </div>
}

function Topics({ words, selected, select, sources }) {
  const options = [
    ['', { name: 'Tất cả chủ đề', icon: LayoutGrid, color: '#ed6b27' }],
    ...topicEntries
  ]
  const counts = { '': words.length }
  for (const word of words) counts[word.topic] = (counts[word.topic] ?? 0) + 1
  return <aside className="panel topics">
    <h2>Chủ đề</h2>
    <div className="topic-list">
      {options.map(([key, { name, icon: Icon, color }]) =>
        <button key={key} aria-pressed={selected === key} onClick={() => select(key)}>
          <Icon size={19} color={color} /><span>{name}</span><small>{counts[key] ?? 0}</small>
        </button>
      )}
    </div>
    <div className="topic-picker">
      <select aria-label="Chủ đề" value={selected} onChange={event => select(event.target.value)}>
        {options.map(([key, { name }]) => <option key={key} value={key}>{name}</option>)}
      </select>
      <ChevronDown size={17} />
    </div>
    <button className="source-link quiet" onClick={sources}><FileText size={17} />Nguồn từ vựng</button>
  </aside>
}

function Filters({ query, setQuery, band, setBand }) {
  return <div className="filters">
    <div className="search">
      <Search size={19} />
      <input type="text" placeholder="Tìm từ vựng, nghĩa..." value={query}
        aria-label="Tìm từ vựng hoặc nghĩa" onChange={event => setQuery(event.target.value)} />
      {query && <button className="icon" aria-label="Xóa tìm kiếm" onClick={() => setQuery('')}><X size={16} /></button>}
    </div>
    <div className="bands" role="group" aria-label="Band điểm gợi ý">
      {[0, ...bands].map(level =>
        <button key={level} aria-pressed={band === level} onClick={() => setBand(level)}>
          {level ? bandName(level) : 'Tất cả'}
        </button>
      )}
    </div>
  </div>
}

function App() {
  const library = useLibrary()
  const [view, setView] = useState('library')
  const [collocationsOnly, setCollocationsOnly] = useState(false)
  const [route, setRoute] = useState(window.location.hash)
  const reading = route === '#ielts' || route === '#reading' || route.startsWith('#reading/')
  const chain = route === '#chain'
  const speaking = route === '#speaking' || route.startsWith('#speaking/')
  const routedView = speaking || reading ? 'ielts' : chain ? 'chain' : null
  const [studySource, setStudySource] = useState(fullLibrary)
  useEffect(() => {
    const onRoute = () => setRoute(window.location.hash)
    window.addEventListener('hashchange', onRoute)
    return () => window.removeEventListener('hashchange', onRoute)
  }, [])
  const [topic, setTopic] = useState('')
  const [band, setBand] = useState(0)
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [modal, setModal] = useState(null)
  const [notice, setNotice] = useState('')
  const noticeTimer = useRef()
  const resultsRef = useRef()

  const ids = view === 'saved' ? library.saved : view === 'study' ? studySource.ids : null
  const collocationView = (view === 'library' && collocationsOnly) || (view === 'study' && studySource.mode === 'collocations')
  const collocations = library.words.filter(word => word.pos === 'collocation')
  const pool = ids ? library.words.filter(word => ids.includes(word.id)) : collocationView ? collocations : library.words
  const search = normalize(query)
  const matches = pool.filter(word => (!band || word.band === band) &&
    (!search || normalize(word.term).includes(search) || normalize(word.meaning).includes(search)))
  const words = matches.filter(word => !topic || word.topic === topic)
  const close = () => setModal(null)

  function notify(message) {
    clearTimeout(noticeTimer.current)
    setNotice(message)
    noticeTimer.current = setTimeout(() => setNotice(''), 3200)
  }

  function clearFilters() {
    setPage(1)
    setTopic('')
    setBand(0)
    setQuery('')
  }

  function navigate(next, reset = false) {
    if (next === 'ielts' || next === 'chain') {
      window.location.hash = next === 'ielts' && speaking ? 'speaking' : next
      return
    }
    if (routedView) window.location.hash = ''
    if (next === view && !routedView && !reset) return
    if (next === 'saved' || view === 'saved' || studySource.mode !== 'library' || reset) {
      clearFilters()
    }
    setView(next)
    setStudySource(fullLibrary)
  }

  function selectStudySource(source) {
    setStudySource(source)
    clearFilters()
  }

  function studyCollocations() {
    selectStudySource({ mode: 'collocations' })
    setView('study')
    window.scrollTo(0, 0)
  }

  function backToList() {
    setCollocationsOnly(studySource.mode === 'collocations')
    navigate(studySource.mode === 'saved' ? 'saved' : 'library')
  }

  function studyDeck(deck) {
    selectStudySource({ mode: 'saved', ids: deck.ids, deckId: deck.id })
    setView('study')
    close()
    window.scrollTo(0, 0)
  }

  function add(word) {
    library.add(word)
    navigate('library', true)
    setCollocationsOnly(word.pos === 'collocation')
    close()
    notify('Đã thêm “' + word.term + '” vào thư viện.')
    window.scrollTo(0, 0)
  }

  return <>
    <Header view={routedView ?? view} navigate={navigate} add={() => setModal({ type: 'add' })} />
    {routedView === 'ielts' && <div className="container skill-switch" role="group" aria-label="Chọn kỹ năng IELTS">
      <a href="#reading" aria-current={reading ? 'page' : undefined}><TextSearch size={17} />Reading</a>
      <a href="#speaking" aria-current={speaking ? 'page' : undefined}><Mic size={17} />Speaking</a>
    </div>}
    {speaking ? <Speaking route={route} /> : reading ? <Reading route={route} /> : chain ? <WordChain words={library.words} /> : <main className="container">
      <Banner library={library} view={view} />
      {view === 'library' && <section className="study-source">
        <div className="source-buttons" role="group" aria-label="Nội dung thư viện">
          <button aria-pressed={!collocationsOnly} onClick={() => { setCollocationsOnly(false); setPage(1) }}>
            <BookOpen size={17} />Tất cả từ vựng
          </button>
          <button aria-pressed={collocationsOnly} onClick={() => { setCollocationsOnly(true); setPage(1) }}>
            <Link2 size={17} />Collocations <small>{collocations.length}</small>
          </button>
        </div>
        {collocationsOnly && <>
          <button className="outline" onClick={studyCollocations}><Layers size={17} />Ôn tất cả collocations</button>
          <p className="hint">Học các từ thường đi cùng nhau. Chọn band luyện tập gợi ý bên dưới.</p>
        </>}
      </section>}
      {view === 'study' && <section className="study-source" aria-label="Chế độ flashcard">
        <div className="source-buttons" role="group" aria-label="Nguồn từ để học">
          <button aria-pressed={studySource.mode === 'library'} onClick={() => { if (studySource.mode !== 'library') selectStudySource(fullLibrary) }}>
            <LibraryBig size={18} />Toàn bộ thư viện <small>{library.words.length}</small>
          </button>
          <button aria-pressed={studySource.mode === 'saved'} onClick={() => { if (studySource.mode !== 'saved') selectStudySource({ mode: 'saved', ids: library.saved }) }}>
            <Bookmark size={18} />Từ đã lưu <small>{library.saved.length}</small>
          </button>
          <button aria-pressed={studySource.mode === 'collocations'} onClick={() => { if (studySource.mode !== 'collocations') studyCollocations() }}>
            <Link2 size={17} />Collocations <small>{collocations.length}</small>
          </button>
        </div>
        {studySource.mode === 'saved' && library.decks.length > 0 && <label className="study-decks">Bộ thẻ
          <select value={studySource.deckId ?? ''} onChange={event => {
            const deck = library.decks.find(item => item.id === event.target.value)
            selectStudySource({ mode: 'saved', ids: deck?.ids ?? library.saved, deckId: deck?.id })
          }}>
            <option value="">Tất cả từ đã lưu</option>
            {library.decks.map(deck => <option key={deck.id} value={deck.id}>{deck.name}</option>)}
          </select>
        </label>}
      </section>}
      {library.storageError && <p className="error">Trình duyệt không lưu được thay đổi. Dữ liệu mới chỉ có trong phiên này.</p>}
      <div className="workspace">
        <Topics words={matches} selected={topic} select={key => { setTopic(key); setPage(1) }}
          sources={() => setModal({ type: 'sources' })} />
        <div className="results" ref={resultsRef}>
          {view === 'saved' && <section className="panel deck-shelf">
            <div className="spread"><h2>Bộ flashcard của bạn</h2>
              <button className="primary" disabled={!pool.length} onClick={() => setModal({ type: 'deck' })}><Plus size={16} />Tạo bộ thẻ</button></div>
            {library.decks.map(deck => <button className="deck-item" key={deck.id} onClick={() => studyDeck(deck)}>
              <Layers size={18} /><strong>{deck.name}</strong><span>{deck.ids.filter(id => library.words.some(w => w.id === id)).length} thẻ</span>
            </button>)}
            {!pool.length && <p>Lưu từ trong thư viện để chọn chúng vào bộ thẻ.</p>}
          </section>}
          <Filters query={query} band={band} setQuery={value => { setQuery(value); setPage(1) }}
            setBand={value => { setBand(value); setPage(1) }} />
          {view === 'study' && <div className="study-nav spread">
            <button className="quiet" onClick={backToList}><List size={17} />Về danh sách</button>
          </div>}
          {words.length === 0 ? <div className="panel empty">
            <SearchX size={36} />
            <h2>{pool.length ? 'Không tìm thấy từ phù hợp' : ids ? 'Bạn chưa lưu từ nào' : collocationView ? 'Chưa có collocation nào' : 'Thư viện đang trống'}</h2>
            {pool.length ? <button className="outline" onClick={clearFilters}>Xóa bộ lọc</button>
              : ids ? <button className="outline" onClick={() => navigate('library')}>Mở thư viện</button>
              : <button className="primary" onClick={() => setModal({ type: 'add' })}>Thêm từ</button>}
          </div> : view === 'study' ?
            <Flashcards key={JSON.stringify([topic, band, search, studySource.mode, studySource.deckId])} words={words} library={library}
              notify={notify} back={backToList} />
            : <WordList words={words} library={library} onDelete={word => setModal({ type: 'delete', word })}
              notify={notify} page={page} move={next => {
                setPage(next)
                resultsRef.current.scrollIntoView({ block: 'start' })
              }} />}
        </div>
      </div>
    </main>}
    {modal?.type === 'add' && <AddForm {...{ topic, band, library, close }} defaultPos={!routedView && collocationView ? 'collocation' : ''} onAdd={add} />}
    {modal?.type === 'deck' && <DeckBuilder words={pool} close={close} create={deck => { library.addDeck(deck); studyDeck(deck) }} />}
    {modal?.type === 'sources' && <Sources close={close} />}
    {modal?.type === 'delete' && <ConfirmDelete word={modal.word} close={close} remove={() => {
      library.remove(modal.word.id)
      close()
      notify('Đã xóa “' + modal.word.term + '”.')
    }} />}
    <div role="status" className="notice">{notice}</div>
  </>
}

createRoot(document.getElementById('root')).render(<App />)
