import { createStoreLogic } from "@xstate/store";

const counterLogic = createStoreLogic({
  context: (input: { initialCount: number }) => ({ count: input.initialCount }),
  on: { inc: (context) => ({ count: context.count + 1 }) },
  selectors: { count: (context) => context.count },
});
