type ReadonlyDomMatrix = Readonly<DOMMatrixReadOnly>

export const create = (init: readonly number[] = [1, 0, 0, 1, 0, 0]): DOMMatrixReadOnly => {
  return new DOMMatrixReadOnly([...init])
}

export const scaleUp = (domMatrix: ReadonlyDomMatrix, deltaScale: number): DOMMatrixReadOnly => {
  return new DOMMatrixReadOnly([domMatrix.a * deltaScale, domMatrix.b])
}
