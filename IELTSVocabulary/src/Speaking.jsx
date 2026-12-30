import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, ChevronDown, Coffee, Compass, Headphones, Home, Mic, Search } from 'lucide-react'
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

  if (topic) return <main className="container speaking practice" key={topic.id}>
    <a className="s-back" href="#speaking"><ArrowLeft size={17} />Chọn chủ đề</a>
    <div className="s-hero">
      <div><p>Speaking Part 1 · {topic.vi}</p><h1 lang="en">{topic.name}</h1>
        <span>Tự trả lời thành tiếng, rồi mở câu hỏi để xem mẫu.</span></div>
      <Mic className="s-mic" aria-hidden="true" />
    </div>
    <section className="s-questions" aria-label="Câu hỏi luyện nói">
      {topic.questions.map(([question, answer], i) => <details key={question}>
        <summary><span className="s-number">{i + 1}</span><strong lang="en">{question}</strong><ChevronDown size={18} /></summary>
        <div className="s-answer"><b>Trả lời mẫu</b><p lang="en">{answer}</p></div>
      </details>)}
    </section>
  </main>

  const visible = speakingTopics.filter(item => (group === -1 || item.group === group) &&
    normalize(item.name + ' ' + item.vi).includes(search))
  return <main className="container speaking">
    <div className="s-hero"><div><p>IELTS Speaking</p><h1>Speaking <em>Part 1</em></h1>
      <span>{speakingTopics.length} chủ đề · {questionCount} câu hỏi có trả lời mẫu</span></div>
      <Mic aria-hidden="true" className="s-mic" /></div>
    <div className="s-tools">
      <label className="s-search"><Search size={18} /><input type="search" value={query} aria-label="Tìm chủ đề Speaking"
        placeholder="Tìm chủ đề, ví dụ: Hometown hoặc quê hương" onChange={e => setQuery(e.target.value)} /></label>
      <div className="s-filters" role="group" aria-label="Nhóm chủ đề">
        {['Tất cả', ...groups.map(item => item.name)].map((name, i) =>
          <button key={name} aria-pressed={group === i - 1} onClick={() => setGroup(i - 1)}>{name}</button>)}
      </div>
    </div>
    {groups.map(({ name, icon: Icon }, i) => {
      const items = visible.filter(item => item.group === i)
      if (!items.length) return null
      return <section className="s-group" key={name}><h2><Icon size={20} />{name}</h2>
        <div className="s-grid">{items.map(item => <a key={item.id} href={'#speaking/' + item.id}>
          <div><strong lang="en">{item.name}</strong><span>{item.vi}</span></div><ArrowRight size={16} />
        </a>)}</div>
      </section>
    })}
    {!visible.length && <div className="panel empty"><p>Không tìm thấy chủ đề phù hợp.</p>
      <button className="outline" onClick={() => { setGroup(-1); setQuery('') }}>Xóa bộ lọc</button></div>}
  </main>
}
