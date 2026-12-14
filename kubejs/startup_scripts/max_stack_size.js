const MAX_STACK_SIZE = 9

ItemEvents.modification(event => {
  event.modify('*', modifications => {
    const current = modifications.item().getDefaultMaxStackSize()
    if (current > MAX_STACK_SIZE) {
      modifications.maxStackSize = MAX_STACK_SIZE
    }
  })
})
