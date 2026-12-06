type EventName = `on${Capitalize<string>}`
type Handler = (event: EventName) => void
const name = 'a'
