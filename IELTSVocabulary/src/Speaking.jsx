import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, ChevronDown, Coffee, Compass, Headphones, Home, LayoutGrid, ListChecks, Search, Shapes } from 'lucide-react'
import readingCat from './reading-cat.png'
import { normalize } from './library'
import { speakingTopics } from './speakingTopics'
import './speaking.css'

const groups = [
  { name: 'Con người & mái nhà', icon: Home },
  { name: 'Học tập & công việc', icon: BookOpen },
  { name: 'Sinh hoạt hằng ngày', icon: Coffee },
  { name: 'Sở thích & công nghệ', icon: Headphones },
  { name: 'Đi lại & thiên nhiên', icon: Compass }
]
const questionCount = speakingTopics.reduce((total, topic) => total + topic.questions.length, 0)

export default function Speaking({ route }) {
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState(-1)
  const topic = speakingTopics.find(item => route === '#speaking/' + item.id)
  const search = normalize(query)
  useEffect(() => { window.scrollTo(0, 0) }, [route])

  if (topic) return <main className="container reading speaking practice" key={topic.id}>
    <div className="lesson-top"><a className="s-back" href="#speaking"><ArrowLeft size={17} />Chọn chủ đề</a><span>Speaking Part 1 · {topic.vi}</span></div>
    <h1 className="lesson-title" lang="en">{topic.name}</h1>
    <p className="hint">Tự trả lời thành tiếng, rồi mở câu hỏi để xem mẫu.</p>
    <section className="s-questions" aria-label="Câu hỏi luyện nói">
      {topic.questions.map(([question, answer], i) => <details className="panel" key={question}>
        <summary><span className="s-number">{i + 1}</span><strong lang="en">{question}</strong><ChevronDown size={18} /></summary>
        <div className="s-answer"><b>Trả lời mẫu</b><p lang="en">{answer}</p></div>
      </details>)}
    </section>
  </main>

  const visible = speakingTopics.filter(item => (group === -1 || item.group === group) &&
    normalize(item.name + ' ' + item.vi).includes(search))
  return <main className="container speaking">
    <div className="banner"><div><h1>Speaking <em>Part 1</em></h1>
      <div className="stats"><span><Shapes />{speakingTopics.length} chủ đề</span><span><ListChecks />{questionCount} câu hỏi</span></div></div>
      <img src={readingCat} alt="" /></div>
    <div className="workspace">
    <aside className="panel topics"><h2>Nhóm chủ đề</h2>
      <div className="topic-list" role="group" aria-label="Nhóm chủ đề">
        {[{ name: 'Tất cả chủ đề', icon: LayoutGrid }, ...groups].map(({ name, icon: Icon }, i) =>
          <button key={name} aria-pressed={group === i - 1} onClick={() => setGroup(i - 1)}>
            <Icon size={18} /><span>{name}</span><small>{i === 0 ? speakingTopics.length : speakingTopics.filter(t => t.group === i - 1).length}</small>
          </button>)}
      </div>
      <div className="topic-picker"><select aria-label="Nhóm chủ đề" value={group} onChange={e => setGroup(Number(e.target.value))}>
        <option value={-1}>Tất cả chủ đề</option>{groups.map(({ name }, i) => <option key={name} value={i}>{name}</option>)}
      </select><ChevronDown size={17} /></div>
    </aside>
    <div className="results">
      <div className="filters"><label className="search"><Search size={18} /><input type="search" value={query} aria-label="Tìm chủ đề Speaking"
        placeholder="Tìm chủ đề Anh, Việt..." onChange={e => setQuery(e.target.value)} /></label></div>
    {groups.map(({ name, icon: Icon }, i) => {
      const items = visible.filter(item => item.group === i)
      if (!items.length) return null
      return <section className="panel s-group" key={name}><h2><Icon size={20} />{name}</h2>
        <div className="s-grid">{items.map(item => <a key={item.id} href={'#speaking/' + item.id}>
          <div><strong lang="en">{item.name}</strong><span>{item.vi}</span></div><ArrowRight size={16} />
        </a>)}</div>
      </section>
    })}
    {!visible.length && <div className="panel empty"><p>Không tìm thấy chủ đề phù hợp.</p>
      <button className="outline" onClick={() => { setGroup(-1); setQuery('') }}>Xóa bộ lọc</button></div>}
    </div></div>
  </main>
}
