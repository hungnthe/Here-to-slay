import { useEffect, useState, type FormEvent } from 'react'
import { roomCode, roomState, SIGNAL_GOAL } from '@station/engine'
import { connectRoom, pulse, useSession } from './session'

function enter(code: string) {
  window.location.assign(window.location.pathname + '?room=' + encodeURIComponent(code))
}

function Lobby() {
  const [input, setInput] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function createRoom() {
    setError('')
    setBusy(true)
    try {
      const response = await fetch('/api/rooms', { method: 'POST' })
      if (!response.ok) throw new Error()
      enter(roomState.parse(await response.json()).code)
    } catch {
      setBusy(false)
      setError('Chưa tạo được phòng. Hãy thử lại.')
    }
  }

  function join(event: FormEvent) {
    event.preventDefault()
    const parsed = roomCode.safeParse(input)
    if (parsed.success) enter(parsed.data)
    else setError('Nhập đủ 8 ký tự trong mã phòng (0–9, A–F).')
  }
  return <>
    <h1>Trạm tín hiệu<span>.</span></h1>
    <p className="lead">Cùng đồng đội gửi {SIGNAL_GOAL} xung năng lượng để đánh thức trạm phát sóng.</p>
    <button className="primary" disabled={busy} onClick={createRoom}>{busy ? 'Đang tạo phòng…' : 'Tạo phòng mới'} <b aria-hidden="true">↗</b></button>
    <form onSubmit={join}>
      <label htmlFor="code">Vào phòng bằng mã</label>
      <div className="join"><input id="code" autoComplete="off" maxLength={8} placeholder="Mã phòng" value={input} onChange={e => setInput(e.target.value.toUpperCase())} />
      <button type="submit">Vào phòng</button></div>
    </form>
    {error && <p role="alert">{error}</p>}
  </>
}

function RoomPanel({ code }: { code: string }) {
  const { room, online, busy, error } = useSession()
  useEffect(() => connectRoom(code), [code])
  const done = room?.charge === SIGNAL_GOAL
  return <>
    <a className="back" href="./">← Sảnh chơi</a>
    <h1>{done ? 'Đã lên sóng' : 'Nạp tín hiệu'}<span>.</span></h1>
    <p className="lead">Chia sẻ mã <strong data-testid="room-code">{code}</strong> để đồng đội vào phòng.</p>
    <div className="meter">
      <div><label htmlFor="energy">Năng lượng</label><output data-testid="charge" aria-live="polite">{room?.charge ?? '—'} / {SIGNAL_GOAL}</output></div>
      <progress id="energy" value={room?.charge ?? 0} max={SIGNAL_GOAL} />
    </div>
    <button className="primary" disabled={!online || busy || done} onClick={() => pulse(code)}>{done ? 'Đã kích hoạt trạm' : 'Gửi xung'} <b aria-hidden="true">↗</b></button>
    <p className="connection" role="status">{online ? '● Đã kết nối' : '○ Chưa kết nối'}</p>
    {error && <p role="alert">{error} <button className="retry" onClick={() => window.location.reload()}>Kết nối lại</button></p>}
  </>
}

function Radar() {
  return <div className="display" aria-hidden="true">
    <div className="scope"><div className="sweep"/><i className="blip one"/><i className="blip two"/><i className="blip three"/></div>
    <div className="ticks"/>
  </div>
}

export function App() {
  const raw = new URLSearchParams(window.location.search).get('room')
  const code = roomCode.safeParse(raw)
  return <main>
    <header><span className="mark" aria-hidden="true">⌁</span> Trạm tín hiệu</header>
    <article><Radar/><section>{raw === null ? <Lobby/> : code.success ? <RoomPanel code={code.data}/> : <><h1>Mã chưa đúng<span>.</span></h1><a href="./">Quay lại sảnh chơi</a></>}</section></article>
  </main>
}
