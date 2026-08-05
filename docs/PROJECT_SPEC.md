# Birthday Website Project Specification

## Project Overview

Build a single-page interactive birthday website dedicated to **Bevan Fabian**.

The purpose of this website is to tell a heartfelt story that slowly builds emotion until the final birthday message. Think of it as a digital love letter with storytelling, smooth animations, relaxing music, and a warm atmosphere.

The website should feel elegant, soft, romantic, and memorable.

Do NOT add unnecessary features outside this specification.

---

# Dedication

This website is a birthday gift created by **Naila Hasna Diwandita** for her beloved boyfriend, **Bevan Fabian**.

The storytelling, atmosphere, and overall experience should reflect a sincere, heartfelt birthday surprise from a girlfriend to her boyfriend.

The emotional tone should feel genuine, warm, affectionate, and personal without becoming overly dramatic or excessively cheesy.

The website should subtly convey that every section is part of a message written by Naila for Bevan.

At the end of the final birthday message, include an elegant signature such as:

With all my love,
**Naila Hasna Diwandita** ❤️

The signature should appear as the closing of the storytelling, making it clear that the entire website is a gift from Naila to Bevan.

---

# Main Concept

The website is NOT a portfolio.
The website is NOT a game.
The website is NOT a dashboard.

It is simply an interactive storytelling experience.

The user scrolls (or presses Next) through several sections that gradually tell a story before reaching the birthday wishes.

Every section should feel like another page of a storybook.

---

# Design Style

Theme:

- Soft romantic
- Valentine's inspired
- Birthday for someone special
- Warm
- Cute
- Elegant

Avoid:

- Neon colors
- Flashy animations
- Heavy gradients everywhere
- Childish appearance
- Too many decorations
- Overly saturated pink

Use colors such as:

- Soft pink
- Rose pink
- White
- Cream
- Light peach
- Very light lavender (optional)

The overall appearance should feel premium instead of overly cute.

---

# Visual Feeling

Imagine:

A calm evening.

Soft music.

Floating petals.

Gentle glowing particles.

Rounded cards.

Smooth transitions.

Comfortable spacing.

Lots of breathing room.

Everything should feel peaceful.

---

# Typography

Use elegant modern fonts.

Possible combinations:

- Poppins
- Nunito
- Quicksand

Large headings.

Readable body text.

Good spacing.

---

# Music

The website must support background music.

Requirements:

- Music file should be stored locally inside the project.
- I should only need to replace the audio file to change the music.
- Audio should loop.
- Volume should be comfortable (around 30-40% by default).
- Include a floating Play/Pause button.
- Do NOT autoplay immediately because browsers may block it.
- Instead, politely ask the visitor to start the experience, then begin the music after interaction.

---

# Storytelling Flow

The website should contain several storytelling sections.

Example progression:

1. Welcome screen

A beautiful opening screen inviting the visitor to begin.

Example feeling:

"There's something I want to tell you..."

A Start button begins the experience.

---

2. The Beginning

Introduce the story slowly.

The text should be editable later.

No hardcoded names except Bevan Fabian.

Keep this section emotionally warm.

---

3. Memories

A section for remembering happy moments.

This section should contain several short paragraphs.

Leave the content easy to edit.

---

4. Appreciation

Talk about why Bevan Fabian is special.

Again, make the content editable.

---

5. Looking Forward

A hopeful section about the future.

Positive.

Comforting.

Warm.

---

6. Birthday Section (Final)

This is the emotional climax of the experience.

Display:

# Happy Birthday
## Bevan Fabian

This section should feel elegant, emotional, and memorable.

Include:

- Larger typography
- Gentle entrance animation
- Floating hearts or petals
- Soft glowing effects
- Calm background music continuing from previous sections

Below it, display the editable birthday message.

At the bottom, end the storytelling with an elegant signature:

With all my love,

**Naila Hasna Diwandita** ❤️

This signature represents the author of the website and should feel like the final page of a heartfelt handwritten letter.

---

# Animations

Use tasteful animations only.

Examples:

- fade in
- slide up
- floating hearts
- floating petals
- soft sparkles
- smooth scrolling
- parallax (very subtle)

Avoid:

- bouncing everywhere
- spinning objects
- excessive movement
- distracting effects

Animations should support the storytelling rather than distract from it.

---

# Background

Use a soft background.

Ideas:

- subtle gradient
- blurred circles
- floating particles
- light decorative hearts

Keep everything minimal.

---

# Components

The website should include:

- Hero section
- Story sections
- Music control
- Progress indicator (optional but elegant)
- Final birthday section

No login.

No database.

No backend.

Everything is static.

---

# Responsiveness

The website must look beautiful on:

- Desktop
- Tablet
- Mobile

Mobile experience is very important.

---

# Performance

Keep animations lightweight.

Avoid unnecessary dependencies.

Optimize for smooth scrolling.

---

# Accessibility

Maintain readable contrast.

Buttons should have hover and focus states.

Animations should respect reduced-motion preferences when possible.

---

# Code Requirements

Write clean and maintainable code.

Organize components clearly.

Separate reusable components.

Keep all story text inside an easily editable file or object.

Keep colors configurable.

Keep music path configurable.

Make future customization easy.

---

# Folder Structure (Preferred)

assets/
    audio/
    images/

components/

sections/

styles/

data/

Inside `data`, store all story texts so they can be edited without touching component logic.

---

# Content Configuration

Provide one configuration file containing:

- website title
- recipient name
- music filename/path
- story paragraphs
- birthday message
- signature

Changing this file should update the entire website.

---

# Final Goal

When someone visits this website, they should feel like they are reading a beautiful digital story made especially for **Bevan Fabian**.

The experience should feel calm, romantic, heartfelt, and memorable, ending with an elegant birthday message.

Do not add unrelated features or change the concept. Stay faithful to this storytelling birthday experience.