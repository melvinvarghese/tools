export default {
  'solar-panel-calculator': { how: 'estimate solar panel count', steps: ['Enter monthly electricity use, average peak sun hours and panel wattage.', 'Adjust the system loss assumption and review the rough panel count.'], faq: [['Is this an installation design or savings quote?', 'No. It is a simplified energy estimate; location, shading, roof direction, equipment and local rules affect real output.']] },
  'roofing-material-calculator': { how: 'estimate roof material quantities', steps: ['Enter the building footprint, roof pitch and allowance for offcuts.', 'Review estimated roof area and the material coverage quantity you specified.'], faq: [['Can I use this as a construction plan?', 'No. It is a rough quantity estimate and does not account for roof geometry, valleys, code requirements or structural design.']] },
  'sod-calculator': { how: 'estimate sod quantity', steps: ['Enter lawn length and width, sod piece dimensions and an optional extra allowance.', 'Review the area and the number of whole pieces to order.'], faq: [['Does it account for curved or irregular lawns?', 'No. Split irregular areas into rectangles, add their areas, and allow extra for cuts.']] },
  'carpet-calculator': {
    how: "use the Carpet calculator",
    steps: ["Enter room and roll sizes.","Compare directions before choosing a layout."],
    faq: [["How is carpet priced?","The estimate charges material for full-width strips and labour for floor area."]],
  },
  'gravel-and-sand-calculator': {
    how: "use the Gravel and sand calculator",
    steps: ["Enter length, width and depth.","Use the bulk density supplied by your vendor."],
    faq: [["Why can weights vary?","Moisture, compaction and grading affect the actual bulk density."]],
  },
  'garden-soil-calculator': {
    how: "use the Garden soil calculator",
    steps: ["Choose a bed or pot.","Set soil depth, quantity and bag size."],
    faq: [["How are pots measured?","The estimate treats pots as straight cylinders and uses the inside diameter."]],
  },
  'curtain-fabric-calculator': {
    how: "use the Curtain fabric calculator",
    steps: ["Enter track width and drop.","Adjust fullness, hems and fabric width."],
    faq: [["How are seams handled?","Enter usable width after allowing for seams. Each fabric drop is cut at full length."]],
  },
  'plywood-sheet-calculator': {
    how: "use the Plywood sheet calculator",
    steps: ["Enter panel and sheet sizes.","Check the cutting orientation and saw gap."],
    faq: [["Does it optimise mixed cuts?","It compares two uniform orientations. Mixed layouts can use fewer sheets."]],
  },
  'wallpaper-calculator': {
    how: "use the Wallpaper calculator",
    steps: ["Enter wall and roll sizes.","Set trimming and pattern repeat."],
    faq: [["Does it support staggered repeats?","The estimate assumes straight matching with full-height drops."]],
  },
  'flooring-cost-calculator': {
    how: "use the Flooring cost calculator",
    steps: ["Enter the room size and prices.","Add a waste allowance for materials."],
    faq: [["How is labour calculated?","Labour applies to the room area before waste."]],
  },
  'construction-cost-calculator': {
    how: "use the Construction cost calculator",
    steps: ["Enter built-up area per floor and number of equal floors.","Set your own rate."],
    faq: [["Which expenses are covered?","Include costs in the rate or add them separately as extras. Land costs are excluded unless entered."]],
  },
  'water-tank-capacity-calculator': {
    how: "use the Water tank capacity calculator",
    steps: ["Choose a shape and enter internal dimensions.","Set the usable percentage."],
    faq: [["Why use internal dimensions?","Wall thickness occupies space and reduces storage volume."]],
  },
  'concrete-calculator': {
    how: "use the Concrete calculator",
    steps: ["Choose the shape.","Enter dimensions and quantity to estimate cubic metres."],
    faq: [["Does this size structural elements?","Use dimensions from your design. The tool only estimates volume and cost."]],
  },
  'brick-calculator': {
    how: "use the Brick calculator",
    steps: ["Set the wall and brick face dimensions.","Choose the number of layers."],
    faq: [["Does the estimate account for bonding patterns?","It uses face area with mortar joints. Actual cuts and bonding patterns can change quantities."]],
  },
  'paint-calculator': {
    how: "use the Paint calculator",
    steps: ["Enter room dimensions and subtract openings.","Set coverage and coat count."],
    faq: [["Is the ceiling included?","The ceiling is optional. Door and window areas apply to walls only."]],
  },
  'tile-calculator': {
    how: "use the Tile calculator",
    steps: ["Enter room and tile dimensions.","Set the pack size and extra allowance."],
    faq: [["How are boxes rounded?","The area estimate includes your allowance before rounding up to whole boxes."]],
  },
  'stair-calculator': { how: 'estimate stair dimensions', steps: ['Enter the floor-to-floor height and maximum preferred riser height.', 'Review the equal riser height and approximate total run.'], faq: [['Is this a structural plan?', 'No. It is a geometry estimate only. Confirm local building rules and have the final stair checked before construction.']] },
  'mulch-calculator': { how: 'estimate mulch volume', steps: ['Enter the bed length, width and mulch depth.', 'Enter the bag volume to see an approximate bag count.'], faq: [['How is mulch volume calculated?', 'Area multiplied by depth gives the volume. The bag count rounds up and is only an estimate.']] },
  'roof-pitch-calculator': { how: 'calculate roof pitch', steps: ['Enter roof rise and horizontal run in the same unit.', 'Review pitch, slope, angle and rafter length.'], faq: [['What does 6 in 12 pitch mean?', 'The roof rises 6 units for every 12 units of horizontal run.']] },
  'drywall-calculator': { how: 'estimate drywall sheets', steps: ['Enter total wall length, height and openings area.', 'Set sheet dimensions and an allowance for cuts.'], faq: [['Does it include ceiling sheets?', 'This estimate covers walls only. Add ceiling area to the wall area if you need a combined estimate.']] },
  'fence-calculator': { how: 'estimate fence materials', steps: ['Enter the fence length and post or panel spacing.', 'Optionally enter a material price per metre to estimate cost.'], faq: [['Does this account for corners and gates?', 'No. Add extra posts and subtract gate openings for your layout; the result is a simple straight-run estimate.']] },
  'paver-calculator': { how: 'estimate patio pavers', steps: ['Enter patio dimensions and paver dimensions.', 'Review the paver count, base volume and sand estimate.'], faq: [['Is the base depth prescribed?', 'No. Enter the depth selected for your project; suitable base depth depends on soil, drainage and use.']] },
  'deck-material-calculator': { how: 'estimate deck boards', steps: ['Enter deck dimensions and board face width.', 'Review board rows, linear board length and boards to buy.'], faq: [['Does this create a construction plan?', 'No. It estimates board quantities for a simple rectangular deck and does not size joists or structural supports.']] },
  'grout-calculator': { how: 'estimate tile grout', steps: ['Enter tiled area, tile size, joint width and tile thickness.', 'Review the estimated grout mass and compare it with the product label.'], faq: [['Why can actual grout use differ?', 'Joint shape, tile edges, workmanship and product density change coverage. Follow the manufacturer’s coverage chart.']] },
  'insulation-calculator': { how: 'estimate insulation packs', steps: ['Enter the area to cover and the coverage listed on the package.', 'Set an allowance for offcuts and review the rounded pack count.'], faq: [['Does it choose an insulation rating?', 'No. It only estimates area coverage. Choose the required insulation rating for your climate and building.']] },
};
