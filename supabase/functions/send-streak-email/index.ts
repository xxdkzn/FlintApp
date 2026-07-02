import { serve }       from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient} from 'https://esm.sh/@supabase/supabase-js@2'

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY') ?? ''

interface EmailPayload {
  email:        string
  username:     string
  streak:       number
  streakAtRisk: boolean
}

function buildEmail(payload: EmailPayload): string {
  const { username, streak, streakAtRisk } = payload

  const emoji   = streak > 30 ? '🏆' : streak > 7 ? '🔥' : '⚡'
  const subject = streakAtRisk
    ? `⚠️ Твой стрик ${streak} дней под угрозой!`
    : `${emoji} ${username}, твой стрик — ${streak} дней!`

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Inter', sans-serif; background: #f5f5f5; }
        .wrapper { max-width: 520px; margin: 40px auto; }
        .card { background: #0F0E17; border-radius: 20px; overflow: hidden; }
        .header { background: linear-gradient(135deg, #7C3AED, #EC4899); padding: 40px 36px; text-align: center; }
        .header-icon { font-size: 56px; display: block; margin-bottom: 12px; }
        .header-title { color: white; font-size: 24px; font-weight: 700; margin: 0; letter-spacing: -0.5px; }
        .body { padding: 36px; }
        .streak-badge { background: rgba(124,58,237,0.2); border: 1px solid rgba(124,58,237,0.4); border-radius: 16px; padding: 24px; text-align: center; margin-bottom: 24px; }
        .streak-num { font-size: 64px; font-weight: 800; color: white; line-height: 1; }
        .streak-label { color: rgba(255,255,255,0.5); font-size: 14px; margin-top: 4px; }
        .text { color: rgba(255,255,255,0.7); font-size: 15px; line-height: 1.6; margin-bottom: 28px; }
        .btn { display: block; background: #7C3AED; color: white; text-decoration: none; text-align: center; padding: 16px 32px; border-radius: 14px; font-weight: 600; font-size: 15px; }
        .footer { color: rgba(255,255,255,0.25); font-size: 12px; text-align: center; padding: 20px 36px; }
        .warning { background: rgba(239,68,68,0.1); border: 1px solid rgba(239,68,68,0.3); border-radius: 12px; padding: 16px; margin-bottom: 24px; color: #fca5a5; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="wrapper">
        <div class="card">
          <div class="header">
            <span class="header-icon">${emoji}</span>
            <p class="header-title">${streakAtRisk ? 'Стрик под угрозой!' : 'Не сдавайся!'}</p>
          </div>
          <div class="body">
            <div class="streak-badge">
              <div class="streak-num">${streak}</div>
              <div class="streak-label">дней подряд 🔥</div>
            </div>
            ${streakAtRisk ? `
            <div class="warning">
              ⚠️ Ты ещё не учился сегодня. Пройди хотя бы один урок чтобы сохранить стрик!
            </div>` : ''}
            <p class="text">
              Привет, <strong style="color:white">${username}</strong>! 👋<br><br>
              ${streakAtRisk
                ? 'Твой стрик может прерваться сегодня ночью. Зайди на Flint и пройди один урок — это займёт всего 10 минут!'
                : `Уже ${streak} дней подряд ты учишься на Flint. Это не просто цифра — это привычка, которую ты строишь каждый день.`}
            </p>
            <a class="btn" href="https://flint-app.vercel.app/learn">
              ${streakAtRisk ? '🚀 Сохранить стрик' : '📖 Продолжить обучение'}
            </a>
          </div>
          <div class="footer">
            Flint · Платформа для обучения программированию<br>
            <a href="#" style="color:rgba(255,255,255,0.25)">Отписаться от уведомлений</a>
          </div>
        </div>
      </div>
    </body>
    </html>
  `
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', {
      headers: {
        'Access-Control-Allow-Origin':  '*',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
      },
    })
  }

  try {
    const payload: EmailPayload = await req.json()

    const res = await fetch('https://api.resend.com/emails', {
      method:  'POST',
      headers: {
        'Authorization': `Bearer ${RESEND_API_KEY}`,
        'Content-Type':  'application/json',
      },
      body: JSON.stringify({
        from:    'Flint <noreply@flint-app.com>',
        to:      [payload.email],
        subject: payload.streakAtRisk
          ? `⚠️ Стрик ${payload.streak} дней под угрозой!`
          : `🔥 ${payload.username}, не останавливайся — ${payload.streak} дней!`,
        html: buildEmail(payload),
      }),
    })

    const data = await res.json()

    return new Response(JSON.stringify({ ok: true, data }), {
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
    })
  } catch (err) {
    return new Response(JSON.stringify({ ok: false, error: String(err) }), {
      status:  500,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
    })
  }
})