export type FreeClass = {
  date: string
  hour: string
  minutes: number
  name: string
  teacher: string
}

const shortDays = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa']
const longDays = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag']

type Slot = [hour: string, minutes: number, name: string, teacher?: string]

function on(date: string, slots: Slot[]): FreeClass[] {
  return slots.map(([hour, minutes, name, teacher = '']) => ({
    date,
    hour,
    minutes,
    name,
    teacher,
  }))
}

export const freeMonthLabel = 'December 2026'

export const freeClasses: FreeClass[] = [
  ...on('2026-12-01', [
    ['16:30', 60, 'feel good vinyasa', 'Lilly'],
    ['18:00', 45, 'Pilates Flow', 'Yara'],
    ['19:00', 60, 'Aroma Yoga for stress relief', 'Lilly'],
  ]),
  ...on('2026-12-02', [
    ['07:00', 45, 'Power Yoga Arms & Core', 'Alena'],
    ['17:00', 45, 'Schultern & Nacken Yoga', 'Lilly'],
    ['18:00', 75, 'Yin Reset', 'Denise'],
    ['19:30', 60, 'Pilates Flow', 'Lilly'],
  ]),
  ...on('2026-12-03', [
    ['12:00', 45, 'Pilates energy boost', 'Lilly'],
    ['17:15', 60, 'Pilates mobility flow', 'Lilly'],
    ['18:30', 75, 'Rücken & Faszien', 'Maria'],
  ]),
  ...on('2026-12-04', [
    ['08:00', 60, 'Yoga für Balance', 'Alena'],
    ['12:00', 45, 'Pilates energy boost', 'Lilly'],
    ['14:15', 60, 'self care yoga', 'Lilly'],
    ['17:30', 60, 'Pilates', 'Sanja'],
  ]),
  ...on('2026-12-05', [
    ['10:00', 75, 'Rücken Power Flow', 'Rebekka'],
    ['11:30', 45, 'mindful stretching', 'Lilly'],
    ['14:00', 120, 'Yoga Art and Chill', 'Lilly'],
    ['16:30', 90, 'Weihnachtskarten selber basteln', 'Lilly'],
  ]),
  ...on('2026-12-06', [
    ['11:00', 75, 'Slow flow with Aroma and Tea', 'Ritika'],
    ['13:30', 180, 'RE:ALIGN – End of Year Yoga & Coaching', 'Lea'],
    ['18:30', 75, 'Reset & Recharge', 'Ulrike'],
    ['20:00', 60, 'Yin Yoga Deep Stretch', 'Lilly'],
  ]),
  ...on('2026-12-07', [
    ['10:00', 60, 'Sunrise Energy EN', 'Laura'],
    ['12:00', 45, 'yogalates', 'Lilly'],
    ['18:00', 75, 'feel good flow', 'Michelle'],
    ['19:35', 60, 'soft evening flow', 'Michelle'],
    ['21:00', 45, 'Yin & Sound EN', 'Lilly'],
  ]),
  ...on('2026-12-08', [
    ['10:00', 60, 'lower back yoga', 'Lilly'],
    ['16:30', 60, 'feel good vinyasa', 'Lilly'],
    ['18:00', 45, 'Pilates Flow', 'Yara'],
    ['19:00', 60, 'Aroma Yoga for stress relief', 'Yara'],
    ['20:45', 45, 'Yin & Sound EN', 'Lilly'],
  ]),
  ...on('2026-12-09', [
    ['07:00', 45, 'Power Yoga Arms & Core', 'Alena'],
    ['14:00', 60, 'Ganzkörper Yoga', 'Lilly'],
    ['16:00', 45, 'Stress melt', 'Lilly'],
    ['17:00', 45, 'Schultern & Nacken Yoga', 'Lilly'],
    ['18:00', 75, 'Yin Reset', 'Denise'],
    ['19:30', 60, 'Pilates Flow', 'Lilly'],
    ['21:00', 45, 'Deep sleep sound bath', 'Hila'],
  ]),
  ...on('2026-12-10', [
    ['10:30', 60, 'Yoga for flexibility', 'Lilly'],
    ['12:00', 45, 'Pilates energy boost', 'Lilly'],
    ['16:00', 60, 'feel good vinyasa', 'Lilly'],
    ['17:15', 60, 'Pilates mobility flow', 'Lilly'],
    ['18:30', 75, 'Rücken & Faszien', 'Julia'],
    ['20:00', 60, 'Yoga & Journaling', 'Lea'],
  ]),
  ...on('2026-12-11', [
    ['08:00', 60, 'Yoga für Balance', 'Alena'],
    ['12:00', 45, 'Pilates energy boost', 'Lilly'],
    ['14:15', 60, 'self care yoga', 'Lilly'],
    ['15:30', 60, 'Happy heart healthy back', 'Lilly'],
    ['17:30', 60, 'Pilates', 'Sanja'],
    ['18:45', 60, 'yoga for stress and anxiety relief', 'Lea'],
    ['20:00', 45, 'sound healing: unwind and restore', 'Hila'],
  ]),
  ...on('2026-12-12', [
    ['10:00', 75, 'Rücken Power Flow', 'Rebekka'],
    ['11:30', 45, 'mindful stretching', 'Lilly'],
    ['14:00', 120, 'Yoga Art and Chill', 'Lilly'],
    ['16:30', 90, 'Weihnachtskarten selber basteln', 'Lilly'],
  ]),
  ...on('2026-12-13', [
    ['11:00', 75, 'Slow flow with Aroma and Tea', 'Ritika'],
    ['16:00', 300, 'cozy creative christmas market', 'Lilly'],
    ['20:00', 60, 'Yin Yoga Deep Stretch', 'Lilly'],
  ]),
  ...on('2026-12-14', [
    ['10:00', 60, 'Sunrise Energy EN', 'Laura'],
    ['12:00', 45, 'yogalates', 'Lilly'],
    ['18:00', 75, 'feel good flow', 'Michelle'],
    ['19:35', 60, 'soft evening flow', 'Michelle'],
    ['21:00', 45, 'Yin & Sound EN', 'Lilly'],
  ]),
  ...on('2026-12-15', [
    ['10:00', 60, 'lower back yoga', 'Lilly'],
    ['16:30', 60, 'feel good vinyasa', 'Lilly'],
    ['18:00', 45, 'Pilates Flow', 'Yara'],
    ['19:00', 60, 'Aroma Yoga for stress relief', 'Yara'],
    ['20:45', 45, 'Yin & Sound EN', 'Lilly'],
  ]),
  ...on('2026-12-16', [
    ['07:00', 45, 'Power Yoga Arms & Core', 'Alena'],
    ['14:00', 60, 'Ganzkörper Yoga', 'Lilly'],
    ['16:00', 45, 'Stress melt', 'Lilly'],
    ['17:00', 45, 'Schultern & Nacken Yoga', 'Lilly'],
    ['18:00', 75, 'Yin Reset', 'Denise'],
    ['19:30', 60, 'Pilates Flow', 'Lilly'],
    ['21:00', 45, 'Deep sleep sound bath'],
  ]),
  ...on('2026-12-17', [
    ['10:30', 60, 'Yoga for flexibility', 'Lilly'],
    ['12:00', 45, 'Pilates energy boost', 'Lilly'],
    ['16:00', 60, 'feel good vinyasa', 'Lilly'],
    ['17:15', 60, 'Pilates mobility flow', 'Lilly'],
    ['18:30', 75, 'Rücken & Faszien', 'Julia'],
    ['20:00', 60, 'Yoga & Journaling', 'Lea'],
  ]),
  ...on('2026-12-18', [
    ['08:00', 60, 'Yoga für Balance', 'Alena'],
    ['12:00', 45, 'Pilates energy boost', 'Lilly'],
    ['14:15', 60, 'self care yoga', 'Lilly'],
    ['15:30', 60, 'Happy heart healthy back', 'Lilly'],
    ['17:30', 60, 'Pilates', 'Sanja'],
    ['18:45', 60, 'yoga for stress and anxiety relief', 'Lea'],
    ['20:00', 45, 'sound healing: unwind and restore'],
  ]),
  ...on('2026-12-19', [
    ['10:00', 75, 'Rücken Power Flow', 'Rebekka'],
    ['11:30', 45, 'mindful stretching', 'Lilly'],
    ['11:30', 60, 'Yin Yoga Deep Stretch', 'Lilly'],
    ['14:00', 120, 'Yoga Art and Chill', 'Lilly'],
    ['16:15', 45, 'Pilates mobility flow DE'],
    ['16:30', 90, 'tea and paint + 10€', 'Lilly'],
    ['17:30', 60, 'Aquarell Kunstworkshop free flow', 'Lilly'],
  ]),
  ...on('2026-12-20', [
    ['11:00', 75, 'Slow flow with Aroma and Tea', 'Ritika'],
    ['18:30', 75, 'Reset & Recharge', 'Ulrike'],
    ['20:00', 60, 'Yin Yoga Deep Stretch', 'Lilly'],
  ]),
  ...on('2026-12-21', [
    ['10:00', 60, 'Sunrise Energy EN', 'Sophie'],
    ['12:00', 45, 'yogalates', 'Lilly'],
    ['18:00', 75, 'feel good flow', 'Michelle'],
    ['19:35', 60, 'soft evening flow', 'Michelle'],
    ['21:00', 45, 'Yin & Sound EN', 'Lilly'],
  ]),
  ...on('2026-12-22', [
    ['10:00', 60, 'lower back yoga', 'Lilly'],
    ['16:30', 60, 'feel good vinyasa', 'Lilly'],
    ['18:00', 45, 'Pilates Flow', 'Yara'],
    ['19:00', 60, 'Aroma Yoga for stress relief', 'Yara'],
    ['20:45', 45, 'Yin & Sound EN', 'Lilly'],
  ]),
  ...on('2026-12-23', [
    ['07:00', 45, 'Power Yoga Arms & Core', 'Alena'],
    ['14:00', 60, 'Ganzkörper Yoga', 'Lilly'],
    ['16:00', 45, 'Stress melt', 'Lilly'],
    ['17:00', 45, 'Schultern & Nacken Yoga', 'Lilly'],
    ['18:00', 75, 'Yin Reset', 'Denise'],
    ['19:30', 60, 'Pilates Flow', 'Lilly'],
    ['21:00', 45, 'Deep sleep sound bath'],
  ]),
  ...on('2026-12-24', [
    ['10:30', 60, 'Yoga for flexibility', 'Lilly'],
    ['12:00', 45, 'Pilates energy boost', 'Lilly'],
    ['16:00', 60, 'feel good vinyasa', 'Lilly'],
    ['17:15', 60, 'Pilates mobility flow', 'Lilly'],
    ['18:30', 75, 'Rücken & Faszien', 'Julia'],
    ['20:00', 60, 'Yoga & Journaling', 'Lea'],
  ]),
  ...on('2026-12-25', [
    ['08:00', 60, 'Yoga für Balance', 'Alena'],
    ['12:00', 45, 'Pilates energy boost', 'Lilly'],
    ['14:15', 60, 'self care yoga', 'Lilly'],
    ['15:30', 60, 'Happy heart healthy back', 'Lilly'],
    ['17:30', 60, 'Pilates', 'Sanja'],
    ['18:45', 60, 'yoga for stress and anxiety relief', 'Lea'],
    ['20:00', 45, 'sound healing: unwind and restore'],
  ]),
  ...on('2026-12-26', [
    ['10:00', 75, 'Rücken Power Flow', 'Rebekka'],
    ['11:30', 45, 'mindful stretching', 'Lilly'],
    ['11:30', 60, 'Yin Yoga Deep Stretch', 'Lilly'],
    ['14:00', 120, 'Yoga Art and Chill', 'Lilly'],
    ['16:15', 45, 'Pilates mobility flow DE'],
    ['16:30', 90, 'tea and paint + 10€', 'Lilly'],
    ['17:30', 60, 'Aquarell Kunstworkshop free flow', 'Lilly'],
  ]),
  ...on('2026-12-27', [
    ['11:00', 75, 'Slow flow with Aroma and Tea', 'Ritika'],
    ['18:30', 75, 'Reset & Recharge', 'Ulrike'],
    ['20:00', 60, 'Yin Yoga Deep Stretch', 'Lilly'],
  ]),
  ...on('2026-12-28', [
    ['10:00', 60, 'Sunrise Energy EN', 'Sophie'],
    ['12:00', 45, 'yogalates', 'Lilly'],
    ['18:00', 75, 'feel good flow', 'Michelle'],
    ['19:35', 60, 'soft evening flow', 'Michelle'],
    ['21:00', 45, 'Yin & Sound EN', 'Lilly'],
  ]),
  ...on('2026-12-29', [
    ['10:00', 60, 'lower back yoga', 'Lilly'],
    ['16:30', 60, 'feel good vinyasa', 'Lilly'],
    ['18:00', 45, 'Pilates Flow', 'Yara'],
    ['19:00', 60, 'Aroma Yoga for stress relief', 'Yara'],
    ['20:45', 45, 'Yin & Sound EN', 'Lilly'],
  ]),
  ...on('2026-12-30', [
    ['07:00', 45, 'Power Yoga Arms & Core', 'Alena'],
    ['14:00', 60, 'Ganzkörper Yoga', 'Lilly'],
    ['16:00', 45, 'Stress melt', 'Lilly'],
    ['17:00', 45, 'Schultern & Nacken Yoga', 'Lilly'],
    ['18:00', 75, 'Yin Reset', 'Denise'],
    ['19:30', 60, 'Pilates Flow', 'Lilly'],
    ['21:00', 45, 'Deep sleep sound bath'],
  ]),
  ...on('2026-12-31', [
    ['10:30', 60, 'Yoga for flexibility', 'Lilly'],
    ['12:00', 45, 'Pilates energy boost', 'Lilly'],
    ['16:00', 60, 'feel good vinyasa', 'Lilly'],
    ['17:15', 60, 'Pilates mobility flow', 'Lilly'],
    ['18:30', 75, 'Rücken & Faszien', 'Julia'],
    ['20:00', 60, 'Yoga & Journaling', 'Lea'],
  ]),
]

export const freeWeeks: string[][] = [
  ['2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04', '2026-12-05', '2026-12-06'],
  ['2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11', '2026-12-12', '2026-12-13'],
  ['2026-12-14', '2026-12-15', '2026-12-16', '2026-12-17', '2026-12-18', '2026-12-19', '2026-12-20'],
  ['2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24', '2026-12-25', '2026-12-26', '2026-12-27'],
  ['2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31'],
]

function utcDate(date: string) {
  const [year, month, day] = date.split('-').map(Number)
  return new Date(Date.UTC(year, month - 1, day))
}

export function dayChip(date: string) {
  const value = utcDate(date)
  return {
    weekday: shortDays[value.getUTCDay()],
    day: String(value.getUTCDate()).padStart(2, '0'),
  }
}

export function classDayLabel(date: string) {
  const value = utcDate(date)
  const [year, month, day] = date.split('-')
  return `${longDays[value.getUTCDay()]}, ${day}.${month}.${year}`
}

export function classStartsAt(item: FreeClass) {
  return new Date(`${item.date}T${item.hour}:00+01:00`).getTime()
}

export function findFreeClass(date: string, hour: string, name: string) {
  return freeClasses.find(item => item.date === date && item.hour === hour && item.name === name)
}
