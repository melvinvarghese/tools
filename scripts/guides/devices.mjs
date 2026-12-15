export default {
  'hearing-frequency-sweep': { how: 'play a frequency sweep safely', steps: ['Set a low volume before starting the sweep.', 'Play or stop the tone and adjust the range if needed.'], faq: [['Can this diagnose hearing loss?', 'No. It is a simple tone playback tool, not a hearing test or medical assessment.'], ['Why can I not hear every frequency?', 'Device speakers, headphones, volume and individual hearing vary. Stop if the sound is uncomfortable.']] },
  'online-ruler': {
    how: "use the Online ruler",
    steps: ["Match the reference line to a physical ruler.","Align the item at zero."],
    faq: [["When should I recalibrate?","Check again after changing browser zoom or screen."]],
  },
  'spacebar-counter': {
    how: "use the Spacebar counter",
    steps: ["Select a round and focus the test area.","Press and release the spacebar repeatedly."],
    faq: [["Does holding the key count?","Auto-repeat events are ignored."]],
  },
  'cps-test': {
    how: "use the CPS test",
    steps: ["Choose a round length.","Start with your first click."],
    faq: [["How is speed calculated?","Fifty clicks in ten seconds give 5 CPS."]],
  },
  'reaction-time-test': {
    how: "use the Reaction time test",
    steps: ["Start a round and wait for the signal before tapping."],
    faq: [["How precise are the results?","Display and input delays are included. Compare several trials on the same device."]],
  },
  'browser-information': {
    how: "use the Browser information",
    steps: ["Review the capabilities reported by your current browser."],
    faq: [["Why do two browsers report different results?","Browsers can limit device details for privacy. An available API may still require permission."]],
  },
  'screen-refresh-rate-tester': {
    how: "use the Screen refresh rate tester",
    steps: ["Keep this tab visible and run a sample."],
    faq: [["Is this the monitor’s advertised refresh rate?","The estimate measures delivered browser frames. Power saving, background load and variable refresh can change it."]],
  },
  'touchscreen-tester': {
    how: "use the Touchscreen tester",
    steps: ["Drag across the grid with one or several fingers."],
    faq: [["What do empty areas mean?","They indicate cells that have received no touch yet. Repeat the pass because browser edge gestures can intercept touches."]],
  },
  'gamepad-tester': {
    how: "use the Gamepad tester",
    steps: ["Connect the controller and press a button while this tab is active."],
    faq: [["What do the axis numbers mean?","An axis typically runs from −1 to 1 with zero near the centre. The order depends on the controller."]],
  },
  'speaker-tester': {
    how: "use the Stereo speaker tester",
    steps: ["Start with the volume low.","Test each side separately."],
    faq: [["Why can I hear both sides?","Mono output, audio enhancements or the speaker wiring can mix the channels."]],
  },
  'microphone-tester': {
    how: "use the Microphone tester",
    steps: ["Start the microphone, speak, then record a short test and listen back."],
    faq: [["Where is the recording stored?","Playback uses a temporary local recording. Clear it or close the page to discard it."]],
  },
  'webcam-tester': {
    how: "use the Webcam tester",
    steps: ["Choose a preferred resolution and start the camera.","Allow access when prompted."],
    faq: [["Is the video saved?","No. The preview stays in the browser. Stop the camera when finished."]],
  },
  'screen-resolution-checker': {
    how: "use the Screen resolution checker",
    steps: ["Check the dimensions, then resize the window or change zoom."],
    faq: [["Why can the figures differ from the panel specification?","The browser reports CSS pixels. Zoom and system scaling affect the estimated pixel count."]],
  },
  'dead-pixel-tester': {
    how: "use the Dead pixel tester",
    steps: ["Choose a solid colour and expand the test area.","Cycle through the colours."],
    faq: [["Can this fix stuck pixels?","This is a visual inspection only. Clean the screen first and compare the same spot across backgrounds."]],
  },
  'double-click-tester': {
    how: "use the Double-click tester",
    steps: ["Make deliberate single clicks, then try double clicks."],
    faq: [["Does a fast pair prove a fault?","No. The threshold is a timing aid. Compare repeated trials with your normal click speed."]],
  },
  'mouse-tester': {
    how: "use the Mouse tester",
    steps: ["Move inside the test area and press each button."],
    faq: [["Why are side buttons different?","Some drivers map side buttons to browser navigation or other shortcuts."]],
  },
  'keyboard-tester': {
    how: "use the Keyboard tester",
    steps: ["Focus the test area and press your keys."],
    faq: [["Why are some keys missing?","The browser or operating system may intercept system shortcuts and special function keys."]],
  },
};
