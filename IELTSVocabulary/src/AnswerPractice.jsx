import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Square, Volume2 } from 'lucide-react'

const preferenceKey = 'vocacat.speaking.voice'
function rank(voice) {
  const natural = /natural|neural|premium|enhanced/i.test(voice.name)
  const british = /^en[-_]GB/i.test(voice.lang)
  return Number(natural) * 8 + Number(british) * 4 + Number(/sonia/i.test(voice.name)) * 2 + Number(voice.default)
}

export default function AnswerPractice({ questions }) {
  const synth = window.speechSynthesis
  const supported = Boolean(synth && window.SpeechSynthesisUtterance)
  const [voices, setVoices] = useState([])
  const [preference, setPreference] = useState(() => {
    try { return localStorage.getItem(preferenceKey) || '' } catch { return '' }
  })
  const [active, setActive] = useState(null)
  const [message, setMessage] = useState('')
  const current = useRef(null)

  useEffect(() => {
    if (!supported) return
    function refresh() {
      setVoices(synth.getVoices().filter(v => /^en(?:[-_]|$)/i.test(v.lang)).sort((a, b) => rank(b) - rank(a)))
    }
    function cancel() {
      if (current.current) {
        current.current = null
        synth.cancel()
      }
    }
    function leavePage() { cancel(); setActive(null) }
    refresh()
    synth.addEventListener('voiceschanged', refresh)
    window.addEventListener('pagehide', leavePage)
    return () => {
      cancel()
      synth.removeEventListener('voiceschanged', refresh)
      window.removeEventListener('pagehide', leavePage)
    }
  }, [synth, supported])

  function stop() {
    if (current.current) {
      current.current = null
      synth.cancel()
    }
    setActive(null)
    setMessage('')
  }

  const automatic = voices.find(v => navigator.onLine || v.localService) || voices[0]
  const chosen = voices.find(v => v.voiceURI === preference)

  function listen(index) {
    stop()
    if (active === index) return
    const sentences = questions[index][1].match(/[^.!?]+(?:[.!?]+|$)/g) || [questions[index][1]]
    setActive(index)

    function read(part, voice) {
      const utterance = new SpeechSynthesisUtterance(sentences[part].trim())
      current.current = utterance
      utterance.lang = voice?.lang || 'en-GB'
      if (voice) utterance.voice = voice
      utterance.rate = 0.94
      utterance.onend = () => {
        if (current.current !== utterance) return
        if (part + 1 < sentences.length) read(part + 1, voice)
        else { current.current = null; setActive(null) }
      }
      function fail(reason) {
        if (current.current !== utterance) return
        const local = voices.find(v => v.localService)
        if (!chosen && voice && !voice.localService && local && !['canceled', 'interrupted'].includes(reason)) {
          read(part, local)
          return
        }
        current.current = null
        setActive(null)
        if (!['canceled', 'interrupted'].includes(reason)) {
          setMessage('Không phát được giọng này. Hãy chọn giọng tiếng Anh khác hoặc kiểm tra giọng đọc đã cài trên thiết bị.')
        }
      }
      utterance.onerror = event => fail(event.error)
      try { synth.speak(utterance) } catch { fail('unavailable') }
    }
    read(0, chosen || automatic)
  }

  return <>
    {supported && voices.length > 0 && <label className="s-voice">Giọng đọc
      <select value={chosen?.voiceURI || ''} onChange={event => {
        const value = event.target.value
        stop()
        setPreference(value)
        try { localStorage.setItem(preferenceKey, value) } catch { /* Session preference still applies. */ }
      }}>
        <option value="">Tự động · {automatic?.name}</option>
        {voices.map(v => <option key={v.voiceURI} value={v.voiceURI}>{v.name}</option>)}
      </select>
    </label>}
    <p role="status" className="s-audio-status">{supported ? message : 'Trình duyệt này chưa hỗ trợ đọc thành tiếng.'}</p>
    <section className="s-questions" aria-label="Câu hỏi luyện nói">
      {questions.map(([question, answer], i) => <details className="panel" key={question}
        onToggle={event => { if (!event.currentTarget.open && active === i) stop() }}>
        <summary><span className="s-number">{i + 1}</span><strong lang="en">{question}</strong><ChevronDown size={18} /></summary>
        <div className="s-answer"><div className="spread"><b>Trả lời mẫu · Mục tiêu 7.0+</b>
          <button type="button" className="s-listen" disabled={!supported} onClick={() => listen(i)}>
            {active === i ? <Square size={15} /> : <Volume2 size={17} />}
            {active === i ? 'Dừng đọc' : 'Nghe câu trả lời'}
          </button>
        </div><p lang="en">{answer}</p></div>
      </details>)}
    </section>
  </>
}
