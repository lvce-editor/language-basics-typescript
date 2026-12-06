export function toAction(props: { id: string; class?: string; run: Function }): IAction {
  return {
    id: props.id,
  }
}
