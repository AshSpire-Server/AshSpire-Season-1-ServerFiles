/**
 * One-time give of items to new players
 */

PlayerEvents.loggedIn(event => {
    // Check if player doesn't have "ashystarting_items" stage yet
    if (!event.player.stages.has("ashystarting_items")) {
    // Add the stage
        event.player.stages.add("ashystarting_items")
        // Give qb to player
        event.player.give("8x minecraft:golden_carrot")
        event.player.give("16x numismatics:spur")
    }
})

PlayerEvents.loggedIn(event => {
    // Check if player doesn't have "ashystarting_items" stage yet
    if (!event.player.stages.has("terinal")) {
    // Add the stage
        event.player.stages.add("terinal")
        // Give qb to player
        event.player.give("stockmarket:market_remote")
    }
})