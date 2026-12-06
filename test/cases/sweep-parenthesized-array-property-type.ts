interface IKeybindingItem {
  keys: (KeyCode | ScanCode)[]
  when: string | undefined
}
