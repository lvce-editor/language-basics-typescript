import type { EditorStatus } from '../EditorStatus/EditorStatus.ts'
import * as InputName from '../InputName/InputName.ts'

const dependencies: Readonly<Record<string, readonly (keyof EditorStatus)[]>> = {
  [InputName.EditorEncoding]: ['encoding'],
  [InputName.EditorEndOfLine]: ['endOfLine'],
}

export const handleEditorStatusChanged = (
  state: StatusBarState,
  editorStatus: EditorStatus | undefined,
  previous: { readonly editorStatus?: EditorStatus } = state,
): StatusBarState => {
  const { statusBarItemsRight } = state
  const oldStatus = previous.editorStatus
  if (!editorStatus) {
    return state
  }
  return state
}
