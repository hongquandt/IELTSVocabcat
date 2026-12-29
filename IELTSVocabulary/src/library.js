import { useEffect, useMemo, useState } from 'react'
import {
  Bike, BookMarked, BriefcaseBusiness, Building2, ChartLine, Cpu, FlaskConical,
  GraduationCap, Handshake, HeartPulse, Landmark, Leaf, Music, Newspaper,
  PenLine, Plane, Scale, TrendingUp, Trophy, Users, Utensils
} from 'lucide-react'
import { vocabulary } from './vocabulary'

export const topics = {
  environment: { name: 'Môi trường', icon: Leaf, color: '#209666' },
  education: { name: 'Giáo dục', icon: GraduationCap, color: '#467ada' },
  technology: { name: 'Công nghệ', icon: Cpu, color: '#8963d7' },
  health: { name: 'Sức khỏe', icon: HeartPulse, color: '#e95f72' },
  transportation: { name: 'Giao thông', icon: Bike, color: '#b6780c' },
  family: { name: 'Gia đình', icon: Users, color: '#128fa0' },
  music: { name: 'Âm nhạc', icon: Music, color: '#ce55a1' },
  sports: { name: 'Thể thao', icon: Trophy, color: '#e87a32' },
  work: { name: 'Công việc', icon: BriefcaseBusiness, color: '#5071c4' },
  travel: { name: 'Du lịch', icon: Plane, color: '#138998' },
  food: { name: 'Ẩm thực', icon: Utensils, color: '#ca5a53' },
  crime: { name: 'Luật & tội phạm', icon: Scale, color: '#8963d7' },
  economy: { name: 'Kinh tế', icon: TrendingUp, color: '#209666' },
  city: { name: 'Đô thị', icon: Building2, color: '#467ada' },
  media: { name: 'Truyền thông', icon: Newspaper, color: '#ad671b' },
  culture: { name: 'Văn hóa', icon: Landmark, color: '#ce55a1' },
  society: { name: 'Xã hội', icon: Handshake, color: '#128fa0' },
  science: { name: 'Khoa học', icon: FlaskConical, color: '#8963d7' },
  academic: { name: 'Học thuật', icon: BookMarked, color: '#467ada' },
  trends: { name: 'Mô tả biểu đồ', icon: ChartLine, color: '#209666' },
  argument: { name: 'Lập luận', icon: PenLine, color: '#e87a32' }
}

export const bands = [5, 6, 7, 8]
export const bandName = band => 'Band ' + band + '.0' + (band === 8 ? '+' : '')
export const normalize = value => value.toLowerCase().normalize('NFD')
  .replace(/\p{M}/gu, '').replaceAll('đ', 'd').replace(/\s+/g, ' ').trim()

const key = 'vocacat.library.v1'
const initial = { added: [], removed: [], saved: [], learned: [] }

function readLibrary() {
  try {
    const data = JSON.parse(localStorage.getItem(key))
    if (data && Object.keys(initial).every(field => Array.isArray(data[field]))) {
      return { ...data, decks: Array.isArray(data.decks) ? data.decks : [] }
    }
  } catch {
    // The page can still be used when storage is blocked.
  }
  return { ...initial, decks: [] }
}

export function useLibrary() {
  const [data, setData] = useState(readLibrary)
  const [storageError, setStorageError] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(data))
      setStorageError(false)
    } catch {
      setStorageError(true)
    }
  }, [data])

  function mark(field, id, active) {
    setData(old => {
      const ids = new Set(old[field])
      if (active) ids.add(id)
      else ids.delete(id)
      return { ...old, [field]: [...ids] }
    })
  }

  function remove(id) {
    const without = item => item !== id
    setData(old => ({
      added: old.added.filter(word => word.id !== id),
      removed: id.startsWith('custom-') ? old.removed : [...old.removed, id],
      saved: old.saved.filter(without),
      decks: old.decks.map(deck => ({ ...deck, ids: deck.ids.filter(without) })).filter(deck => deck.ids.length),
      learned: old.learned.filter(without)
    }))
  }

  function add(word) {
    setData(old => ({ ...old, added: [word, ...old.added] }))
  }

  const words = useMemo(() => {
    // Keep a learner's own definition when an update adds the same term.
    const wordKey = word => word.topic + ':' + normalize(word.term)
    const custom = new Set(data.added.map(wordKey))
    const removed = new Set(data.removed)
    const builtIn = vocabulary.filter(word => !removed.has(word.id) && !custom.has(wordKey(word)))
    return [...data.added, ...builtIn]
  }, [data.added, data.removed])
  function addDeck(deck) {
    setData(old => ({ ...old, decks: [deck, ...old.decks] }))
  }

  return { ...data, words, add, addDeck, remove, mark, storageError }
}
