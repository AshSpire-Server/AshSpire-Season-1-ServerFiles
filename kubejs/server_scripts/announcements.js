ServerEvents.tick(event => {
  // Get the server's total uptime in ticks
  const ticks = event.server.tickCount;

  // 72000 ticks = 1 hour
  // If the remainder is 0, a full hour has passed -> Send Donate Message
  if (ticks % 72000 === 0) {
    const donateJson = JSON.stringify([
      { text: "[Ashspire] ", color: "dark_purple", bold: true },
      {
        text: "☕ Click here to support the SMP on Ko-fi!",
        color: "gold",
        underlined: true,
        clickEvent: { action: "open_url", value: "https://ko-fi.com/ashspiresmp" },
        hoverEvent: { action: "show_text", contents: "Click to open the donation page!" }
      }
    ]);

    event.server.runCommandSilent(`tellraw @a ${donateJson}`);
  }

  // 36000 ticks = 30 minutes
  // If the remainder is 36000, we are exactly halfway through the hour -> Send Vote Message
  else if (ticks % 72000 === 36000) {
    const voteJson = JSON.stringify([
      { text: "[Ashspire] ", color: "dark_purple", bold: true },
      {
        text: "🗳️ Click here to vote for the SMP!",
        color: "aqua",
        underlined: true,
        clickEvent: { action: "open_url", value: "https://www.createmodservers.com/server/ashspire-smp-82b30528" },
        hoverEvent: { action: "show_text", contents: "Click to open the voting page!" }
      }
    ]);

    event.server.runCommandSilent(`tellraw @a ${voteJson}`);
  }
});