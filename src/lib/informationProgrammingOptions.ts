/** Return a stable, question-specific permutation without changing its answer key. */
export function getInformationProgrammingOptionOrder(questionId: string, optionCount: number): number[] {
  let state = 2166136261;
  for (let index = 0; index < questionId.length; index += 1) {
    state = Math.imul(state ^ questionId.charCodeAt(index), 16777619) >>> 0;
  }
  if (state === 0) state = 1;

  const random = () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 4294967296;
  };

  const order = Array.from({ length: optionCount }, (_, index) => index);
  for (let index = order.length - 1; index > 0; index -= 1) {
    const otherIndex = Math.floor(random() * (index + 1));
    [order[index], order[otherIndex]] = [order[otherIndex], order[index]];
  }
  return order;
}
