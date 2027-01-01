import { useEffect, useRef, useState } from 'react'
import { ExternalLink, Plus, Trash2, X } from 'lucide-react'
import { bands, bandName, topics, normalize } from './library'

export function Dialog({ title, close, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog ref={ref} aria-labelledby="dialog-title" onCancel={close}
      onClick={event => { if (event.target === ref.current) close() }}>
      <section className="modal">
        <div className="spread">
          <h2 id="dialog-title">{title}</h2>
          <button className="icon" aria-label="Đóng" onClick={close}><X /></button>
        </div>
        {children}
      </section>
    </dialog>
  )
}

export function AddForm({ topic, band, library, onAdd, close, defaultPos = '' }) {
  const [error, setError] = useState('')
  function submit(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const word = Object.fromEntries([...fields].map(([field, value]) => [field, value.trim()]))
    if (!word.term || !word.meaning) return setError('Hãy điền từ tiếng Anh và nghĩa tiếng Việt.')
    if (word.pos === 'collocation' && !/\S\s+\S/.test(word.term)) return setError('Hãy nhập một cụm gồm ít nhất hai từ tiếng Anh.')
    if (library.words.some(item => normalize(item.term) === normalize(word.term) && item.topic === word.topic)) {
      return setError('Từ này đã có trong chủ đề đã chọn.')
    }
    word.ipa = word.ipa.replace(/^\/+|\/+$/g, '').trim()
    const id = 'custom-' + (crypto.randomUUID?.() ?? Date.now())
    onAdd({ ...word, id, band: Number(word.band) })
  }

  return (
    <Dialog title="Thêm từ vựng" close={close}>
      <form onSubmit={submit} onChange={() => setError('')}>
        <label>Từ hoặc cụm từ tiếng Anh *
          <input name="term" required maxLength={80} placeholder="Ví dụ: renewable energy" autoFocus />
        </label>
        <label>Nghĩa tiếng Việt *
          <input name="meaning" required maxLength={180} placeholder="Năng lượng tái tạo" />
        </label>
        <div className="pair">
          <label>Chủ đề
            <select name="topic" defaultValue={topic || 'environment'}>
              {Object.entries(topics).map(([key, item]) => <option key={key} value={key}>{item.name}</option>)}
            </select>
          </label>
          <label>Band gợi ý
            <select name="band" defaultValue={band || 6}>
              {bands.map(level => <option key={level} value={level}>{bandName(level)}</option>)}
            </select>
          </label>
        </div>
        <div className="pair">
          <label>Từ loại
            <select name="pos" defaultValue={defaultPos}>
              <option value="">Chọn từ loại</option>
              {Object.entries({
                'n.': 'Danh từ', 'v.': 'Động từ', 'adj.': 'Tính từ', 'adv.': 'Trạng từ',
                'phr. v.': 'Cụm động từ', phrase: 'Cụm từ', collocation: 'Collocation (kết hợp từ)', idiom: 'Thành ngữ', other: 'Khác'
              }).map(([value, name]) => <option key={value} value={value}>{name}</option>)}
            </select>
          </label>
          <label>Phiên âm IPA<input name="ipa" maxLength={90} placeholder="/…/" /></label>
        </div>
        <label>Câu ví dụ<textarea name="example" maxLength={320} rows={2} placeholder="Viết một câu tiếng Anh với từ mới…" /></label>
        {error && <p className="error" role="alert">{error}</p>}
        <div className="actions">
          <button type="button" className="outline" onClick={close}>Hủy</button>
          <button className="primary"><Plus size={18} />Thêm từ</button>
        </div>
      </form>
    </Dialog>
  )
}

export function ConfirmDelete({ word, close, remove }) {
  return (
    <Dialog title="Xóa từ vựng?" close={close}>
      <p>Từ <strong lang="en">{word.term}</strong> và tiến độ học của từ này sẽ bị xóa khỏi thư viện trên trình duyệt này.</p>
      <div className="actions">
        <button className="outline" onClick={close}>Hủy</button>
        <button className="primary danger" onClick={remove}><Trash2 size={17} />Xóa từ</button>
      </div>
    </Dialog>
  )
}

const references = {
  environment: ['IDP IELTS', 'https://ielts.idp.com/prepare/article-environment-vocabulary-for-ielts'],
  education: ['IELTS Jacky', 'https://www.ieltsjacky.com/education-vocabulary.html'],
  technology: ['IELTS Jacky', 'https://www.ieltsjacky.com/technology-vocabulary.html'],
  health: ['IELTS Jacky', 'https://www.ieltsjacky.com/health-vocabulary.html'],
  transportation: ['IELTS Jacky', 'https://www.ieltsjacky.com/transportation-vocabulary.html'],
  family: ['IELTS Jacky', 'https://www.ieltsjacky.com/family-vocabulary.html'],
  music: ['IELTS Jacky', 'https://www.ieltsjacky.com/music-vocabulary.html'],
  sports: ['IELTS Jacky', 'https://www.ieltsjacky.com/sports-vocabulary.html'],
  work: ['IDP IELTS', 'https://ielts.idp.com/vietnam/about/news-and-articles/article-ielts-vocabulary-career/en-gb'],
  travel: ['British Council', 'https://learnenglish.britishcouncil.org/free-resources/vocabulary/b1-b2/air-travel'],
  food: ['IDP IELTS', 'https://ielts.idp.com/prepare/article-ielts-food-vocabulary'],
  crime: ['IELTS Liz', 'https://ieltsliz.com/crime-vocabulary-exercise/'],
  economy: ['IDP IELTS', 'https://ielts.idp.com/prepare/article-business-vocabulary-for-ielts'],
  city: ['IELTS Jacky', 'https://www.ieltsjacky.com/buildings-vocabulary.html'],
  media: ['IELTS Liz', 'https://ieltsliz.com/advertising-vocabulary-and-pronunciation/'],
  culture: ['IELTS Liz', 'https://ieltsliz.com/100-ielts-essay-questions/art/'],
  society: ['IELTS Liz', 'https://ieltsliz.com/common-essay-topics-for-ielts/'],
  science: ['IDP IELTS', 'https://ielts.idp.com/vietnam/about/news-and-articles/article-describe-a-science-subject-that-you-studied-and-liked/en-gb'],
  academic: ['Academic Word List', 'https://www.wgtn.ac.nz/lals/resources/academicwordlist/awl-headwords'],
  trends: ['IELTS Liz', 'https://ieltsliz.com/ielts-line-graph-vocabulary/'],
  argument: ['British Council', 'https://learnenglish.britishcouncil.org/free-resources/writing/b2/opinion-essay']
}

export function Sources({ close }) {
  return (
    <Dialog title="Nguồn từ vựng" close={close}>
      <p>VocaCat tham khảo các bài học và đề thi mẫu dưới đây để chọn chủ đề, từ và cụm từ. Nghĩa tiếng Việt và ví dụ được biên soạn riêng.</p>
      <div className="sources">
        {Object.entries(topics).map(([key, item]) => {
          const [source, url] = references[key]
          return <a key={key} href={url} target="_blank" rel="noreferrer">
            <span>{item.name} · {source}</span><ExternalLink size={15} />
          </a>
        })}
      </div>
      <p>Band 5.0 đến 8.0+ là mức luyện tập gợi ý do VocaCat phân nhóm. IELTS đánh giá cả độ đa dạng, độ chính xác và cách dùng từ theo ngữ cảnh.</p>
      <a href="https://ielts.org/take-a-test/preparation-resources/writing-test-resources" target="_blank" rel="noreferrer">Tiêu chí chấm IELTS <ExternalLink size={15} /></a>
    </Dialog>
  )
}
