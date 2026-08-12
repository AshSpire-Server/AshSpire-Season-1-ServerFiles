ItemEvents.foodEaten(event => {
    if (event.item.id == 'ashspire:xp_roll') {
        event.player.giveExperiencePoints(7)
    }
})

ItemEvents.foodEaten(event => {
    if (event.item.id == 'ashspire:hyper_xp_roll') {
        event.player.giveExperiencePoints(28)
    }
})