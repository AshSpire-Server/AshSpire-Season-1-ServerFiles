StartupEvents.registry('item', event => {
  event.create('ashspire:unfinished_cuhpsicle')
    .displayName('Cuh Mixture')
    .texture('ashspire:item/unfinished_cuhpsicle')
    
    event.create('ashspire:cuhpsicle').food(food => {
    food
    .nutrition(8)
    .saturation(1)
    .removeEffect('minecraft:poison')
    .alwaysEdible()
    .fastToEat()
    })
})
StartupEvents.modifyCreativeTab("create:base", event => {
    event.addAfter("create:brass_ingot", ["create:refined_radiance", "create:shadow_steel", "create:shadow_steel_casing", "create:refined_radiance_casing"])
    
})