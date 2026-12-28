interface Guide {
  slug: string;
  app: string;
  title: string;
  summary: string;
  steps: [string, string][];
  note: string;
  related: string[];
}

export const guides: Guide[] = [
  {
    slug: 'organize-photos-without-importing',
    app: 'vistogallery',
    title: 'How to organize photos on Mac without importing them',
    summary: 'Point VistoGallery at a folder you already use. It builds a local catalog, so photos can stay on your Mac or an external drive.',
    steps: [
      ['Start with one folder', 'In VistoGallery, add a folder that contains a small shoot. Choose the original folder rather than copying the photos into a new location.'],
      ['Make a shortlist', 'Browse the thumbnails and give your keepers a star rating. Add a tag such as “coast” to shots taken on different days.'],
      ['Save a smart album', 'Filter by tag and rating, then save the filter as a smart album. Rate another matching photo and check that it appears without moving the file.'],
    ],
    note: 'Back up both the original folders and the catalog. The catalog holds your organization and edit drafts, so a catalog backup alone cannot restore the photos.',
    related: ['mergefolders', 'project-purge'],
  },
  {
    slug: 'clean-old-node-modules',
    app: 'project-purge',
    title: 'How to clean up old node_modules folders on Mac',
    summary: 'Use Project Purge to find dependency folders in inactive projects, review the space they occupy and move selected folders to the Trash.',
    steps: [
      ['Scan your projects directory', 'Select the folder where you keep your repositories. Open the build folders category and look for node_modules. Scanning alone leaves files in place.'],
      ['Check what you can rebuild', 'Filter by project age. For each candidate, check that the package manifest, lockfile and access to any private packages are still available. Skip dependencies you edited locally.'],
      ['Try one inactive project', 'Select only its node_modules folder. Check the path and estimated size before confirming. Keep the Trash intact while you test the result.'],
      ['Verify the project', 'When you next need it, restore dependencies with the project’s usual package manager. For an npm project with a matching package-lock.json, run npm ci in the project directory.'],
    ],
    note: 'Moving files to the Trash does not immediately recover all of their disk space. Confirm you can rebuild before permanently removing anything.',
    related: ['nymbra', 'mergefolders'],
  },
  {
    slug: 'merge-folders-without-overwriting',
    app: 'mergefolders',
    title: 'How to merge folders on Mac without overwriting files',
    summary: 'Merge Folders previews the move and gives incoming files a numbered name when a file with the same name already exists.',
    steps: [
      ['Try a small example', 'Create two test folders, each containing a different photo called beach.jpg. Keep a separate backup before merging any important folders.'],
      ['Choose the destination', 'Open Merge Folders and choose your source and destination. The destination is the folder that should contain both sets of files.'],
      ['Review the preview', 'Check how many files will move and how many will be renamed. The existing beach.jpg should keep its name. The incoming photo becomes beach (2).jpg if that name is available.'],
      ['Check both files', 'Run the merge and open the destination. Compare both images. Use Undo Merge before making further changes if you picked the wrong destination.'],
    ],
    note: 'Undo relies on a move log. It cannot restore a deleted file, and it leaves a file alone if its previous location is occupied. Logs expire after 90 days.',
    related: ['vistogallery', 'project-purge'],
  },
  {
    slug: 'preview-windows-from-mac-dock',
    app: 'dockmission',
    title: 'How to preview open windows from the Mac Dock',
    summary: 'With Dockmission running, point to an app in the Dock to see its windows. Use the keyboard grid when you already know which window you want.',
    steps: [
      ['Open two windows', 'Use two separate Finder windows with different folders so you can recognize each one. Two tabs inside one window will not show the same result.'],
      ['Preview from the Dock', 'Move the pointer over the Finder icon. Look above or beside the Dock for the previews, then choose the window you want.'],
      ['Try the keyboard', 'Press Control + Option + G to open the grid. Type the letter shown for an app, then the number on one of its windows. Repeat the sequence to return to that window.'],
    ],
    note: 'If a trackpad swipe stops working, try the keyboard shortcut. It does not depend on the private framework used for swipe gestures.',
    related: ['nymbra', 'fadernest'],
  },
  {
    slug: 'terminal-command-notifications',
    app: 'nymbra',
    title: 'How to get notified when a Mac terminal command finishes',
    summary: 'Enable shell integration in Nymbra and run a long task in a background zsh tab. Select the notification to return to the tab that finished.',
    steps: [
      ['Enable shell integration', 'Open Nymbra Settings → Behavior and enable Shell integration. It is off by default. Open a new zsh tab so the integration loads.'],
      ['Test a background command', 'Run sleep 60 in the new tab. It waits for one minute without changing files. Switch to another tab while the command runs.'],
      ['Return to the result', 'Select the completion notification to revisit the command. Open Command History with Command + Shift + H to check its duration and exit status.'],
    ],
    note: 'If no notification appears, check notification permissions for Nymbra in macOS System Settings. Shell integration also saves local command history, so avoid putting secrets in commands.',
    related: ['project-purge', 'dockmission'],
  },
  {
    slug: 'control-hdmi-volume-on-mac',
    app: 'fadernest',
    title: 'How to control HDMI volume with a Mac keyboard',
    summary: 'If your HDMI monitor plays sound but the volume keys are locked, FaderNest can provide software volume control through its optional audio driver.',
    steps: [
      ['Check the output first', 'In System Settings → Sound → Output, choose the physical monitor. Play audio quietly. If the monitor is silent, check the cable, input and speaker settings before installing anything.'],
      ['Choose the right download', 'The ZIP contains FaderNest. The separate FaderNestAudio package adds software volume. You can use brightness controls without the audio driver.'],
      ['Enable software volume', 'After installing the optional driver and restarting, select the physical display again. Open FaderNest, choose Enable HDMI volume and review the microphone permission prompt.'],
      ['Test the keys', 'Start at low volume. Try F10 to mute, F11 to lower the volume and F12 to raise it. If your keyboard uses standard function keys, hold Fn as well.'],
    ],
    note: 'The monitor’s hardware volume and software volume are separate. Lower the monitor’s own volume before switching back to the direct output.',
    related: ['dockmission', 'nymbra'],
  },
];
