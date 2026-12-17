export default {
  "download-time-calculator": {
    "how": "use the download time calculator",
    "steps": [
      "Choose the file size unit and the speed unit separately. Use 100% for ideal conditions or reduce the percentage to allow for other traffic.",
      "Review the result and use Copy results to save the figures. Reset restores the starting values."
    ],
    "sections": [
      {
        "heading": "Calculation and example",
        "paragraphs": [
          "Divide file size in megabits by effective Mbps. A 50 GB download at 100 Mbps takes 4,000 seconds, or 1 hour 6 minutes 40 seconds, at full speed.",
          "Related tool — [[wifi-transfer-time-calculator]]."
        ]
      }
    ],
    "faq": [
      [
        "Why is my download slower than expected?",
        "Network congestion and server limits can reduce throughput. Enter the speed you actually see in MB/s (megabytes per second), or lower the usable percentage."
      ]
    ]
  },
  "wifi-transfer-time-calculator": {
    "how": "use the wi-Fi transfer time calculator",
    "steps": [
      "Enter the folder size and local link rate. Use the source drive’s read speed and the receiving drive’s write speed.",
      "Review the result and use Copy results to save the figures. Reset restores the starting values."
    ],
    "sections": [
      {
        "heading": "Calculation and example",
        "paragraphs": [
          "Use the slowest of the read, wireless and write rates. A 600 Mbps link at 50% delivers 37.5 MB/s. A drive writing 25 MB/s limits 10 GB to 400 seconds.",
          "Related tool — [[download-time-calculator]]."
        ]
      }
    ],
    "faq": [
      [
        "Do I need my internet speed?",
        "For a local transfer between devices on the same network, use the Wi-Fi link speed. Small files and shared airtime can increase the total time."
      ]
    ]
  },
  "video-file-size-calculator": {
    "how": "use the video file size and bitrate calculator",
    "steps": [
      "Enter the running time and average audio and video bitrates. Set a target size to see how much bitrate is available for video after audio is accounted for.",
      "Review the result and use Copy results to save the figures. Reset restores the starting values."
    ],
    "sections": [
      {
        "heading": "Calculation and example",
        "paragraphs": [
          "Multiply combined video and audio Mbps by seconds and divide by 8 for decimal MB. Ten minutes at 5 Mbps plus 128 kbps audio needs about 384.6 MB.",
          "Related tool — [[audio-file-size-calculator]]."
        ]
      }
    ],
    "faq": [
      [
        "Will the exported file fit exactly?",
        "Container overhead and variable bitrate can change the size. Set a slightly smaller target when a site has a firm upload limit."
      ]
    ]
  },
  "audio-file-size-calculator": {
    "how": "use the audio file size calculator",
    "steps": [
      "Enter the recording length and total compressed bitrate. Choose one channel for mono or two for stereo when comparing PCM sizes.",
      "Review the result and use Copy results to save the figures. Reset restores the starting values."
    ],
    "sections": [
      {
        "heading": "Calculation and example",
        "paragraphs": [
          "Multiply total kbps by seconds and divide by 8,000 for decimal MB. One hour at 128 kbps takes about 57.6 MB. PCM bitrate comes from sample rate × bit depth × channels.",
          "Related tool — [[m4a-to-mp3]]."
        ]
      }
    ],
    "faq": [
      [
        "Does stereo double the file size?",
        "Stereo doubles raw PCM size compared with mono. For compressed audio, enter the total bitrate for all channels. Headers and tags add a little extra data."
      ]
    ]
  },
  "internet-data-usage-calculator": {
    "how": "use the internet data usage calculator",
    "steps": [
      "Enter the combined average bitrate and minutes per day. Set the number of days and the allowance for that same period.",
      "Review the result and use Copy results to save the figures. Reset restores the starting values."
    ],
    "sections": [
      {
        "heading": "Calculation and example",
        "paragraphs": [
          "Multiply Mbps by seconds of use and divide by 8,000 for decimal GB. One hour per day at 5 Mbps uses 2.25 GB daily or 67.5 GB in 30 days.",
          "Related tool — [[download-time-calculator]]."
        ]
      }
    ],
    "faq": [
      [
        "Which speed should I enter?",
        "Use the average stream bitrate. For calls include both upload and download. Your plan’s maximum speed can be much higher than the actual stream rate."
      ]
    ]
  },
  "photo-storage-calculator": {
    "how": "use the photo storage capacity calculator",
    "steps": [
      "Enter the available space and average file size. Choose how much space to keep free and how many photos you plan to store.",
      "Review the result and use Copy results to save the figures. Reset restores the starting values."
    ],
    "sections": [
      {
        "heading": "Calculation and example",
        "paragraphs": [
          "Divide usable storage in MB by average photo size and round down. With 10% reserved, 64 decimal GB holds about 11,520 photos of 5 MB each.",
          "Related tool — [[file-size-analyzer]]."
        ]
      }
    ],
    "faq": [
      [
        "How do I find the average photo size?",
        "Check the total size of a sample folder and divide by its photo count. Include RAW files or paired images if you plan to keep them."
      ]
    ]
  },
  "hours-from-now": {
    "how": "use the hours from now calculator",
    "steps": [
      "Choose Earlier or Later and enter the hours plus any additional minutes. The starting point is the current time on your device.",
      "Review the live result and use Copy results to save the figures. Reset restores the starting values."
    ],
    "sections": [
      {
        "heading": "Calculation and example",
        "paragraphs": [
          "Add elapsed minutes to the device clock. Starting Monday at 10 AM, 72 hours later is Thursday at 10 AM if the time zone offset stays the same.",
          "Related tool — [[time-zone-converter]]."
        ]
      }
    ],
    "faq": [
      [
        "What happens when clocks change?",
        "The calculator adds real elapsed time. A daylight saving change can move the displayed local hour forward or back."
      ]
    ]
  },
  "time-until-calculator": {
    "how": "use the time until calculator",
    "steps": [
      "Set a local clock time. The display counts down to the next occurrence while the page stays open.",
      "Review the live result and use Copy results to save the figures. Reset restores the starting values."
    ],
    "sections": [
      {
        "heading": "Calculation and example",
        "paragraphs": [
          "Choose a clock time to count down to its next occurrence. From 1:30 PM to 5 PM there are 3 hours 30 minutes, or 210 minutes.",
          "Related tool — [[alarm-clock]]."
        ]
      }
    ],
    "faq": [
      [
        "What if the time has already passed?",
        "The countdown uses tomorrow’s date if the chosen minute has passed. It shows zero during the target minute. Use an alarm if you need a sound."
      ]
    ]
  },
  "sleep-duration-calculator": {
    "how": "use the sleep duration calculator",
    "steps": [
      "Enter bedtime and wake time. Include time spent falling asleep separately from time awake during the night.",
      "Review the result and use Copy results to save the figures. Reset restores the starting values."
    ],
    "sections": [
      {
        "heading": "Calculation and example",
        "paragraphs": [
          "Subtract awake time from time in bed. From 10:30 PM to 7 AM is 8 hours 30 minutes. After 25 minutes awake, estimated sleep is 8 hours 5 minutes.",
          "Related tool — [[hours-calculator]]."
        ]
      }
    ],
    "faq": [
      [
        "Can I use this for a nap?",
        "Yes. An earlier wake time counts as the following day. The calculation uses clock readings and assumes no daylight saving change."
      ]
    ]
  },
  "work-hours-remaining-calculator": {
    "how": "use the work hours remaining calculator",
    "steps": [
      "Enter the shift start and current time. Set the paid hours required and split unpaid breaks into those already taken and those still planned.",
      "Review the result and use Copy results to save the figures. Reset restores the starting values."
    ],
    "sections": [
      {
        "heading": "Calculation and example",
        "paragraphs": [
          "Add paid hours and all unpaid breaks to the start. An 8-hour shift from 9 AM with 45 minutes of breaks ends at 5:45 PM. At 1 PM after a 30-minute break, 4.5 paid hours remain.",
          "Related tool — [[hours-calculator]]."
        ]
      }
    ],
    "faq": [
      [
        "Does this handle night shifts?",
        "Yes. A current time earlier than the start is on the next day. Use a shift shorter than 24 hours and enter only unpaid breaks."
      ]
    ]
  },
  "days-until-retirement": {
    "how": "use the days until retirement calculator",
    "steps": [
      "Choose your first day of retirement. The count starts today and excludes the retirement date.",
      "Review the result and use Copy results to save the figures. Reset restores the starting values."
    ],
    "sections": [
      {
        "heading": "Calculation and example",
        "paragraphs": [
          "Count from today up to the retirement date. If you retire next Monday and today is Friday, that leaves three calendar days and one weekday.",
          "Related tool — [[days-between-dates]]."
        ]
      }
    ],
    "faq": [
      [
        "Are holidays and leave deducted?",
        "The weekday count excludes weekends only. Enter the first day you will be retired. Use the date calculator for a custom list of holidays."
      ]
    ]
  },
  "target-cgpa-calculator": {
    "how": "use the target CGPA calculator",
    "steps": [
      "Choose the grade scale, then enter your current and target grades on that scale. Separate completed credits from those still to earn.",
      "Review the result and use Copy results to save the figures. Reset restores the starting values."
    ],
    "sections": [
      {
        "heading": "Calculation and example",
        "paragraphs": [
          "Subtract points already earned from the target points for all credits, then divide by remaining credits. With 80 credits at 7.5 and 40 left, a target of 8 requires a 9 average.",
          "Related tool — [[cgpa-calculator]]."
        ]
      }
    ],
    "faq": [
      [
        "What if the required average exceeds my scale?",
        "The target is out of reach with the credits entered. The maximum shows what full grades would achieve. Retakes or replacement grades can change the result."
      ]
    ]
  },
  "fuel-mileage-calculator": {
    "how": "use the fuel mileage calculator",
    "steps": [
      "Enter the odometer readings at two full refills. Include all litres purchased after the first reading through the second refill.",
      "Review the result and use Copy results to save the figures. Reset restores the starting values."
    ],
    "sections": [
      {
        "heading": "Calculation and example",
        "paragraphs": [
          "Subtract the previous reading from the current reading and divide by refill litres. A 450 km trip on 30 litres gives 15 km/L or about 6.67 L/100 km.",
          "Related tool — [[fuel-cost-calculator]]."
        ]
      }
    ],
    "faq": [
      [
        "When should I record the readings?",
        "Start with a full tank. Record the odometer again at the next full refill and include any fuel bought in between. A partial final refill can overstate mileage."
      ]
    ]
  },
  "battery-charging-time-calculator": {
    "how": "use the battery charging time calculator",
    "steps": [
      "Enter the battery capacity, starting and target percentages and estimated average charging current at the battery.",
      "Review the result and use Copy results to save the figures. Reset restores the starting values."
    ],
    "sections": [
      {
        "heading": "Calculation and example",
        "paragraphs": [
          "Multiply capacity by the fraction to refill and divide by average current. A 5,000 mAh battery going from 20% to 80% needs about 3,000 mAh, or two hours at 1,500 mA.",
          "Related tool — [[electricity-bill-estimator]]."
        ]
      }
    ],
    "faq": [
      [
        "Can I enter the wattage on my charger?",
        "Use average net current entering the battery in mA. Charger wattage alone cannot give that value. Device use and slower charging near full can extend the estimate."
      ]
    ]
  },
  "ppi-calculator": {
    "how": "use the screen pixel density calculator (PPI)",
    "steps": [
      "Enter the native pixel width and height and measure the visible diagonal in inches, excluding the bezel.",
      "Review the result and use Copy results to save the figures. Reset restores the starting values."
    ],
    "sections": [
      {
        "heading": "Calculation and example",
        "paragraphs": [
          "Divide the diagonal pixel count by diagonal inches. A 1920 × 1080 panel has about 2,203 diagonal pixels. At 24 inches that gives about 91.79 PPI.",
          "Related tool — [[screen-resolution-checker]]."
        ]
      }
    ],
    "faq": [
      [
        "Which resolution should I use?",
        "Use the panel’s native resolution and the visible diagonal. Browser dimensions can depend on zoom or display scaling. The calculation assumes square pixels."
      ]
    ]
  }
};
