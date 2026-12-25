// Rule-based DEMO assistant. Not a language model. Every fact is read from the club data.
import { categories } from '../data/categories'
import { clubs, getClub } from '../data/clubs'
import type { AssistantReply, ChatMessage, Club } from '../types'
import { formatDate, upcomingEvents } from './search'

const has = (text: string, word: string) =>
  new RegExp(`\\b${word}${word.length <= 3 ? '\\b' : ''}`, 'i').test(text)

const scheduleText = (c: Club) => c.schedule.map((s) => `${s.day} ${s.start}–${s.end} (${s.activity})`).join('; ')
const feeText = (c: Club) => `${c.membershipFee.membership} ${c.membershipFee.additional}`

export function demoReply(messages: ChatMessage[]): AssistantReply {
  const text = (messages[messages.length - 1]?.text ?? '').toLowerCase()

  // Clubs named in this message
  const named = clubs.filter((c) => has(text, c.id) || text.includes(c.name.toLowerCase()) || (c.id === 'swimming' && has(text, 'swim')) || (c.id === 'robotics' && has(text, 'robot')))
  // Follow-ups such as "how much does it cost?" refer to the last clubs shown
  const previous = [...messages].slice(0, -1).reverse().find((m) => m.clubIds?.length)?.clubIds ?? []
  const context = named.length ? named : previous.map((id) => getClub(id)!).filter(Boolean)
  const reply = (body: string, list: Club[]): AssistantReply => ({ text: body, clubIds: list.map((c) => c.id) })
  const lines = (list: Club[], fn: (c: Club) => string) => list.map((c) => `• ${c.name}: ${fn(c)}`).join('\n')
  const target = context.length ? context : clubs

  if (/compare|\bvs\b|versus|difference/.test(text)) {
    if (context.length < 2) return reply('Tell me two clubs to compare, for example "Compare Swimming and Music".', [])
    return reply(lines(context, (c) => `${c.summary}\n  Fee: ${c.membershipFee.membership}\n  Meets: ${c.schedule.map((s) => s.day).join(', ')}\n  Level: ${c.membershipRequirements.beginner}`), context)
  }
  if (/\bfree\b|\bfees?\b|cost|price|pay|how much/.test(text)) {
    const list = !context.length && /\bfree\b/.test(text) ? clubs.filter((c) => c.membershipFee.isFree) : target
    return reply(`Here are the demo costs:\n${lines(list, feeText)}`, list)
  }
  if (/when|schedule|time|meet(ing)? (day|time)|what day/.test(text)) return reply(`Demo meeting times:\n${lines(target, scheduleText)}`, target)
  if (/where|location|venue|room/.test(text)) return reply(`Demo venues:\n${lines(target, (c) => c.location.venue)}`, target)
  if (/event|happening|upcoming/.test(text)) {
    const list = upcomingEvents(20).filter((e) => !context.length || context.some((c) => c.id === e.clubId)).slice(0, 4)
    if (!list.length) return reply('There are no upcoming demo events for that selection.', context)
    return reply(`Upcoming demo events:\n${list.map((e) => `• ${e.name}: ${formatDate(e.date)}, ${e.start}, ${e.location}`).join('\n')}`, clubs.filter((c) => list.some((e) => e.clubId === c.id)))
  }
  if (/join|require|rules?\b|eligib|beginner|experience/.test(text)) {
    if (!context.length) return reply('Which club would you like to join? Every club lists its requirements on its profile page.', clubs)
    return reply(lines(context, (c) => `${c.membershipRequirements.whoCanJoin} ${c.membershipRequirements.beginner} You need: ${c.membershipRequirements.requirements.join('; ')}.`), context)
  }
  if (/contact|wechat|leader|founder|president|captain/.test(text)) {
    return reply(`Demo contacts (not real accounts):\n${lines(target, (c) => `${c.leader.name}, ${c.leader.role}, ID ${c.founderContact.wechatId}`)}`, target)
  }
  if (named.length) return reply(lines(named, (c) => c.description), named)

  // Interest matching
  const scored = clubs
    .map((c) => ({ club: c, score: c.keywords.filter((k) => has(text, k)).length + (text.includes(categories.find((x) => x.id === c.category)!.name.toLowerCase()) ? 2 : 0) }))
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
  if (scored.length) {
    const list = scored.slice(0, 3).map((s) => s.club)
    return reply(`Based on your interests, I suggest:\n${lines(list, (c) => c.summary)}\n\nYou can ask me about cost, schedule or how to join.`, list)
  }
  if (/all clubs|list|which clubs|what clubs/.test(text)) return reply('These are the five demo clubs:', clubs)
  return reply('I can match clubs to your interests. What do you enjoy most: sport, making images, technology, music, or meeting people from other cultures?\n\nI am a demo with simple keyword matching, so short, direct questions work best.', [])
}
