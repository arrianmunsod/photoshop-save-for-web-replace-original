# Adobe Photoshop - Save for Web, Replace Original

A Photoshop JSX script that automates image exporting and replacement using Save for Web (Legacy). Created for my daily work preparing technical site survey reports and documents, it eliminates repetitive manual tasks. Shared publicly for anyone who finds it useful.

`Click the thumbnail to watch the demo on YouTube.`
[![Watch the video](https://img.youtube.com/vi/uxwffOgA2bY/maxresdefault.jpg)](https://www.youtube.com/watch?v=uxwffOgA2bY)

## Features

- Supports JPG, JPEG, and PNG images.
- Exports JPG images at 100% quality.
- Exports PNG images in PNG-24 format.
- Saves the exported image in the same directory as the original.
- Retains the original filename without adding suffixes.
- Automatically replaces the original image after verifying the exported file.
- Displays a brief success notification.
- Automatically closes the document after processing without prompting to save.

## Installation

### Install in Photoshop

1. Download the `.jsx` file.
2. Copy it into Photoshop's Scripts directory.

   **Windows:**
   `C:\Program Files\Adobe\Adobe Photoshop [Version]\Presets\Scripts\`

3. Restart Photoshop.
4. Navigate to **File → Scripts**.
5. Select **Save_for_Web_Delete_Original** to run it.

## Adding a Keyboard Shortcut

For quicker access, you can assign a keyboard shortcut to the script.

1. Open Photoshop.
2. Navigate to **Edit → Keyboard Shortcuts**.
3. Under **Shortcuts For**, select **Application Menus**.
4. Expand **File → Scripts**.
5. Find `Save_for_Web_Delete_Original`.
6. Click the shortcut field and assign your preferred key combination.
7. Click **Accept** to save.

*Note: Keyboard shortcut availability depends on your Photoshop version and configuration.*

## Requirements

- Adobe Photoshop
- Windows or macOS
- Photoshop ExtendScript (`.jsx`) support

## Important Notice

**This script replaces the original image file.**

Before replacing the original, it verifies that the exported file exists and contains data. Nevertheless, I recommend testing the script on duplicate images first, especially when working with important files.

## Purpose

This script was created to simplify a repetitive task in my professional reporting and document preparation workflow.

It is shared publicly so that others who encounter the same repetitive task can also benefit from it.

Feel free to use it for personal or professional purposes.


<p align="center">
  <a href="https://github.com/arrianmunsod">
    <strong>← BACK TO ARRIAN'S GITHUB PROFILE</strong>
  </a>
  <br>
  <sub>Explore more projects, scripts, and technical documentation.</sub>
</p>
