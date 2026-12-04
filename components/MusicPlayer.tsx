'use client'

import { useRef, useState } from 'react'
import { useLang } from '@/lib/LangContext'
import Icon from './Icon'
import styles from './MusicPlayer.module.css'

const SOURCES = ['/audio/qa/piste-a.mp3', '/audio/qa/piste-b.mp3'] as const

export default function MusicPlayer() {
  const { t } = useLang()
  const audio = useRef<HTMLAudioElement>(null)
  const active = useRef(0)
  const [index, setIndex] = useState(0)
  const [status, setStatus] = useState<'idle' | 'loading' | 'error' | 'ended'>('idle')

  async function select(next: number) {
    const element = audio.current
    if (!element || next < 0 || next >= SOURCES.length) return
    setStatus('idle')
    if (active.current !== next) {
      active.current = next
      setIndex(next)
      element.src = SOURCES[next]
    } else if (element.error) {
      element.load()
    }
    try {
      await element.play()
    } catch (error) {
      if (active.current === next && !(error instanceof DOMException && error.name === 'AbortError')) {
        setStatus('error')
      }
    }
  }

  return (
    <section className={styles.player} aria-label={t('player.demo')}>
      <div className={styles.header}>
        <span className={styles.icon} aria-hidden="true"><Icon name="disc" size={24} /></span>
        <div>
          <p className={styles.label}>{t('player.demo')}</p>
          <h2>{t('player.test_title')} {index === 0 ? 'A' : 'B'}</h2>
        </div>
      </div>
      <audio
        ref={audio}
        className={styles.audio}
        aria-label={t('player.test_title')}
        controls
        preload="metadata"
        src={SOURCES[0]}
        onPlaying={() => setStatus('idle')}
        onWaiting={() => setStatus('loading')}
        onPause={() => setStatus((old) => old === 'loading' ? 'idle' : old)}
        onError={() => setStatus('error')}
        onEnded={() => {
          if (active.current + 1 < SOURCES.length) void select(active.current + 1)
          else setStatus('ended')
        }}
      />
      <div className={styles.queue} aria-label={t('player.test_queue')} role="group">
        {SOURCES.map((source, i) => (
          <button key={source} type="button" aria-pressed={i === index} onClick={() => void select(i)}>
            {t('player.test_title')} {i === 0 ? 'A' : 'B'}
          </button>
        ))}
      </div>
      <p className={styles.status} role="status">
        {status === 'loading' ? t('player.test_loading') :
          status === 'error' ? t('player.test_error') :
          status === 'ended' ? t('player.test_ended') : t('player.test_notice')}
      </p>
    </section>
  )
}
