import type { Register } from 'claude-code'

const line = (model: string, effort: string | undefined) =>
  `model ${model.replace(/^claude-/, '')} · effort ${effort ?? '-'}`

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const r = await next(e)
    $.ui.status(line(await $.session.model(), undefined))
    return r
  })

  on('turn.step', async function* ($, e, next) {
    if (e.agentId === undefined) {
      $.ui.status(line(e.model, e.effort === undefined ? undefined : String(e.effort)))
    }
    return yield* next(e)
  })
}
