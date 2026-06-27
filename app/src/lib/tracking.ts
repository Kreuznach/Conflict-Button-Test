import { TEST_KEY, type EventName, type ShareType } from '../types/test'
import { supabase } from './supabaseClient'

export const trackEvent = async (
  sessionId: string | null,
  testKey: string,
  eventName: EventName,
  payload?: Record<string, unknown>,
) => {
  if (!supabase) return

  await supabase.from('test_events').insert({
    session_id: sessionId,
    test_key: testKey,
    event_name: eventName,
    event_payload: payload ?? {},
  })
}

export const trackShare = async (
  sessionId: string | null,
  shareType: ShareType,
  payload?: Record<string, unknown>,
) => {
  await trackEvent(sessionId, TEST_KEY, mapShareToEventName(shareType), payload)
  if (!supabase) return

  await supabase.from('test_share_logs').insert({
    session_id: sessionId,
    test_key: TEST_KEY,
    share_type: shareType,
  })
}

const mapShareToEventName = (shareType: ShareType): EventName => {
  if (shareType === 'image_download') return 'share_image_clicked'
  if (shareType === 'x_share') return 'x_share_clicked'
  if (shareType === 'link_copy') return 'copy_link_clicked'
  return 'share_link_clicked'
}
