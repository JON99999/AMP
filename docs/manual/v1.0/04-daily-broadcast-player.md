# Running Your Show (Player Tab)

The **Player** tab is your home base on the air. It shows the active show and every announcement due during your broadcast window.

## Reading the Player Screen

- **Active Show Banner**: Displays the current show name and time slot.
- **Announcement Cards**: List every scheduled spot in chronological order.
- **Status Labels**: Indicate each spot's live state:
  - **To Be Played** / **To Be Read**: Upcoming spot waiting for its broadcast window.
  - **Play Now** / **Read Now**: Spot is currently inside its active broadcast window.
  - **Playing**: Audio spot is currently playing on air.
  - **Played [time]** / **Read [time]**: Spot completed and written to the log.
  - **Missed**: Scheduled window passed without a logged play or read.
  - **File not found.** (with **Get Help**): Audio or script file could not be found in `media_announcements/`.
- **Next Announcement Indicator**: When no spots are due in your immediate **Now** or **Future** display window, **Live** mode displays **Next Announcement: h:mm AM/PM** (or substitutes the date if the next scheduled announcement is more than 12 hours away on a future day; hover for the full date and time).

<!-- SCREENSHOT: v1.0-05-player-anatomy.png -->

## Playing a Prerecorded Audio Spot

1. Find the audio spot in your **Player** list.
2. Click the circular **Play** icon next to the spot (**Play Now**).
3. Watch the waveform progress and timer move as the spot plays through your audio output.
4. Let the track finish, or click the **Stop** square icon (**Stop Audio**) if you need to cut it early.
5. Confirm the card status updates to **Played [time]** once finished.

<!-- SCREENSHOT: v1.0-06-audio-playing.png -->

> **NOTE:** While audio is actively playing or a **Live Read** window is open, AMP pauses background refreshes so your on-air playback is never interrupted.

> **TIP:** Test your studio speaker or mixer level using a short Station ID before your show starts.
