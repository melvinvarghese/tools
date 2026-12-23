// How-to steps and questions for the time tools. [[slug]] links to another tool.
export default {
  'birthday-countdown': { how: 'count down to a birthday or event', steps: ['Choose Birthday or Custom event date.', 'Enter a date and review the days remaining; for a February 29 birthday, choose how to handle non-leap years.'], faq: [['Can I count down to a one-time event?', 'Yes. Choose Custom event date and enter a future date.'], ['How is a February 29 birthday handled?', 'Choose February 28 or March 1 for years that do not include February 29.'], ['Is my date stored online?', 'No. The calculation runs locally in your browser.']] },
  'habit-tracker-generator': {
    how: "use the Habit tracker generator",
    steps: ["Choose a month and enter one habit per line.","Save the tracker."],
    faq: [["Does February include leap days?","The grid follows the number of days in your selected month."]],
  },
  'printable-calendar': {
    how: "use the Printable calendar generator",
    steps: ["Select a month or year.","Enter events by date and export to PDF."],
    faq: [["How does a full year print?","Each month gets a separate landscape A4 page."]],
  },
  'online-clock': {
    how: "use the Online clock",
    steps: ["Choose a theme and hour format.","Toggle seconds and full screen."],
    faq: [["How do I correct the time?","The display follows the clock on your device."]],
  },
  'event-calendar-file-generator': {
    how: "use Event calendar file generator",
    steps: ["Enter a title, location and UTC start and finish times.","Select Run.","Download the ICS file and check the time in your calendar."],
    faq: [["What does the all-day option use?","It creates one calendar day using the start date."]],
  },
  'shift-roster-maker': {
    how: "use Shift roster maker",
    steps: ["Use a calendar date and 24-hour start and finish times for each shift.","Select Run.","Review the overlap column for scheduling conflicts."],
    faq: [["Can a shift cross midnight?","An end time at or before the start is treated as the following day."]],
  },
  'time-duration-adder': {
    how: "use Time duration adder",
    steps: ["Enter one duration per line with seconds in the last position.","Select Run.","Copy the total in hours, minutes and seconds."],
    faq: [["Does the total wrap after midnight?","No. Adding 23:45:00 and 01:30:00 gives 25:15:00."]],
  },
  'online-scoreboard': {
    how: "use the Online scoreboard",
    steps: ["Name both teams, set a time and use the scoring buttons."],
    faq: [["Can I project the score?","Use full screen on a connected display. This scoreboard is local to this tab and does not sync between devices."]],
  },
  'stopwatch': {
    how: 'use the online stopwatch',
    steps: [
      'Press Start, or the Space bar.',
      'Press Lap, or L, to record a lap time.',
      'Press Space to stop and R to reset.',
    ],
    faq: [
      ['Does the stopwatch keep running in a background tab?', 'Yes. Time is measured from the clock, not counted in steps, so it stays accurate when you switch tabs.'],
      ['How accurate is it?', 'It shows hundredths of a second and is accurate to a few milliseconds, which is plenty for sports and timing tasks.'],
      ['Can I time my typing?', 'The [[typing-speed-test]] starts on the first character and calculates speed and accuracy for you.'],
      ['What do the lap columns show?', 'Lap time is how long that lap took. Total is the time on the stopwatch when you pressed Lap.'],
    ],
  },
  'countdown-timer': {
    how: 'set a countdown timer',
    steps: [
      'Enter the hours, minutes and seconds.',
      'Press Start.',
      'An alarm plays when the time is up. Keep the tab open.',
    ],
    faq: [
      ['Will the timer work if I switch tabs?', 'Yes. The timer keeps time from the clock, and the time left shows in the tab title. Keep the tab open and your sound on.'],
      ['Can I set a timer for over an hour?', 'Yes. Enter any number of hours, minutes and seconds.'],
      ['How do I time work and breaks?', 'Use [[pomodoro-timer]]. It switches between focus blocks and breaks on its own.'],
    ],
  },
  'time-zone-converter': {
    how: 'convert time zones',
    steps: [
      'Turn on Live world clocks to watch the current time in the selected cities.',
      'Set a date and time, and the place it is in.',
      'Read the same moment in every other place.',
      'Add the cities you need. Your list is remembered in this browser.',
    ],
    faq: [
      ['Does the world clock update automatically?', 'Yes. Live mode updates the current local time and UTC offset for each selected zone once a second. Turn it off to compare a fixed date and time.'],
      ['Does it handle daylight saving time?', 'Yes. Each place uses its own daylight saving rules for the date you pick, so a meeting next month shows the right time.'],
      ['What is the time difference between India and the UK?', 'India is 5 hours 30 minutes ahead of the UK in winter and 4 hours 30 minutes ahead in British summer time.'],
      ['How do I plan a meeting across time zones?', 'Set the meeting time in your own city, then read the time for each person’s city, with its offset from UTC. Move the time until it suits everyone.'],
    ],
  },
  'days-between-dates': {
    how: 'count the days between two dates',
    steps: [
      'Pick the start and end dates. Optionally list holidays as YYYY-MM-DD dates, one per line, to exclude them from the business-day count.',
      'Tick Count the end date too if both days should count.',
      'Or use the second panel to add or subtract days, working days, weeks, months or years.',
    ],
    faq: [
      ['How many business days are between two dates?', 'The tool counts Monday to Friday. You can optionally enter holidays to exclude; the tool does not supply a country holiday calendar.'],
      ['Should I count the end date?', 'For durations such as a hotel stay, leave it unticked. For counting days such as leave from Monday to Friday, tick it so both ends count.'],
      ['How do I find the date 90 days from today?', 'In the second panel, keep today as the start date, choose Add, type 90 and pick Days.'],
    ],
  },
  'hours-minutes-days-converter': {
    how: 'use the hours, minutes and days converter',
    steps: [
      'Choose Hours or Minutes as the starting unit. Enter a duration, such as 1.5 for an hour and a half when Hours is selected.',
      'Read both totals as you type. The breakdown shows whole days and the time left over, down to seconds.',
      'Use Copy beside a result to paste just the number into a spreadsheet or timesheet.',
    ],
    sections: [
      { heading: 'How do you convert hours to minutes?', paragraphs: ['Multiply the number of hours by 60. A 2.75-hour flight takes 2.75 × 60 = 165 minutes, or 2 hours and 45 minutes.'] },
      { heading: 'How do you convert hours to days?', paragraphs: ['Divide the number of hours by 24. A 36-hour trip lasts 36 ÷ 24 = 1.5 days. Multiply the fractional part by 24 to get the remaining 12 hours.'] },
      { heading: 'How do you convert minutes to days?', paragraphs: ['Divide the number of minutes by 1,440 because each day has 24 × 60 minutes. For example, 2,160 ÷ 1,440 = 1.5 days.'] },
    ],
    faq: [
      ['How many days is 1,500 minutes?', '1,500 minutes equals 1 day and 1 hour. Subtract 1,440 minutes for the first day and the remaining 60 minutes make one hour.'],
      ['Why does the converter show ≈ beside some totals?', 'The ≈ symbol marks a decimal rounded to ten places. For example, 8 hours is exactly one third of a day. The breakdown uses the original duration, so rounding does not change the remaining hours or minutes.'],
      ['Is 1.30 hours the same as 1 hour and 30 minutes?', 'No. The decimal part, 0.30 hours, equals 18 minutes. Enter 1.5 hours for 1 hour and 30 minutes. To total several clock durations, use the [[time-duration-adder]].'],
      ['Does a day mean a workday?', 'A day here always means 24 hours. For eight-hour shifts, divide your hours by 8 instead. The [[hours-calculator]] can total shifts and subtract breaks.'],
    ],
  },
  'hours-calculator': {
    how: 'calculate hours worked',
    steps: [
      'Enter the start time, end time and break in minutes.',
      'Press Add a day for each extra day.',
      'Optionally enter an hourly rate to see the pay.',
    ],
    faq: [
      ['How do I calculate hours for a night shift?', 'Enter the times as they are, such as 22:00 to 06:00. An end time earlier than the start counts as the next day.'],
      ['How do I convert minutes to decimal hours?', 'Divide the minutes by 60. For example, 7 hours 45 minutes is 7.75 hours. You can also [[hours-minutes-days-converter|convert hours to minutes and days]].'],
      ['Can I add up a whole week?', 'Yes. Add a row for each day. The weekly total and pay update as you type.'],
    ],
  },
  'pomodoro-timer': {
    how: 'use the Pomodoro timer',
    steps: [
      'Set the focus length, usually 25 minutes, and the break lengths.',
      'Press Start and work until the sound plays.',
      'Take the break. A long break comes after every few focus blocks.',
    ],
    faq: [
      ['What is the Pomodoro technique?', 'You work in focused blocks of about 25 minutes with a 5-minute break after each, and a longer break after four blocks.'],
      ['Can I change the times?', 'Yes. Set any focus, short break and long break length, and how many focus blocks come before a long break.'],
      ['Does it start the next block by itself?', 'Only if you tick Start the next block on its own. Otherwise it waits for you to press Start.'],
    ],
  },
  'alarm-clock': {
    how: 'set an online alarm',
    steps: [
      'Pick the alarm time and add a label if you like.',
      'Press Set alarm.',
      'Keep the tab open, your sound on and your computer awake.',
    ],
    faq: [
      ['Will the alarm ring if my computer sleeps?', 'No. A sleeping computer pauses the browser. Change your power settings to keep it awake, or use your phone’s alarm.'],
      ['Can I set more than one alarm?', 'Yes. Set as many as you need. Each one appears in the list with its time and label.'],
      ['How do I snooze the alarm?', 'Press Snooze 5 minutes when it rings, or Stop to turn it off.'],
    ],
  },
  'week-number': {
    how: 'find the week number',
    steps: [
      'Pick a date, or press Today.',
      'Read its ISO week number and the US week number.',
      'See every week of the year in the table.',
    ],
    faq: [
      ['What week number is it today?', 'Press Today to see this week’s ISO week number and the dates of its Monday and Sunday.'],
      ['How are ISO week numbers counted?', 'ISO weeks start on Monday. Week 1 is the week that contains the year’s first Thursday, so early January can belong to the last week of the year before.'],
      ['Why does the US week number differ?', 'US weeks start on Sunday, and week 1 is the week that contains 1 January. The two systems can differ by one week.'],
    ],
  },
  'age-calculator': {
    how: 'calculate age',
    steps: [
      'Enter the date of birth.',
      'Leave Age on as today, or pick another date.',
      'Read the age in years, months and days, plus the days until the next birthday.',
    ],
    faq: [
      ['How do I calculate exact age?', 'Count full years from the birth date, then full months, then the remaining days. The tool does this for you, including leap years.'],
      ['How do I find someone’s age on a past date?', 'Change the Age on date. This is useful for forms that ask for age on a cut-off date, such as exams and job applications.'],
      ['How many days old am I?', 'The tool shows your age in total days as well as years, months and days.'],
    ],
  },
  'stopwatch-interval-hiit': {
    how: 'run a HIIT interval timer',
    steps: ['Set work seconds, rest seconds and number of rounds.', 'Press Start to run the timer with audio beep cues.'],
    faq: [['Does it play sound between rounds?', 'Yes. Web Audio plays short cues at transitions and the final 3 seconds.']],
  },
  'roman-date-converter': {
    how: 'convert a date to Roman numerals',
    steps: ['Pick a date, separator and day/month/year order.', 'Copy the Roman numeral date.'],
    faq: [['Which numerals are used?', 'Standard subtractive Roman numerals (I, V, X, L, C, D, M).']],
  },
};
