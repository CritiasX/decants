import { useEffect, useState } from 'react'
import { getApiHealth } from './healthApi.ts'

export function useHealthStatus(): string {
  const [status, setStatus] = useState('Checking API and database...')

  useEffect(() => {
    let active = true

    getApiHealth()
      .then(({ api, database }) => {
        if (active) {
          setStatus(`API ${api} · MySQL ${database}`)
        }
      })
      .catch(() => {
        if (active) {
          setStatus('API or MySQL unavailable')
        }
      })

    return () => {
      active = false
    }
  }, [])

  return status
}
