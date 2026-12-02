# Engineering Portfolio Optimization: Action Item Checklist

This checklist translates high-level website feedback into concrete, sequential tasks. Each item includes the rationale, exact implementation steps, and concrete examples tailored to an Electrical Engineering and Physics focus.

---

## Phase 1: Hero Section & Professional Positioning (High Impact, Fast Setup)

### 1.1 Replace Generic Bio with a High-Impact Value Proposition
* **Goal:** Immediately establish technical domain and specialization within the first five seconds of page load.
* **Current Pattern:** *"I am a sophomore studying Electrical Engineering and Physics at Case Western Reserve University..."*
* **Action Steps:**
  1. Update the primary `<h1>` headline to focus on role and domain rather than student standing alone.
  2. Use a concise sub-headline specifying your primary technical pillars: Custom PCB Design, Mixed-Signal Circuits, and Embedded Firmware.
  3. Relocate university graduation year and degree details to a secondary tag or the "About" section.
* **Suggested Copy:**
  > **Yuan Dong**  
  > *Electrical Engineering & Applied Physics | Hardware Design & Embedded Firmware*  
  > Designing high-reliability mixed-signal PCBs, sensor interfaces, and STM32 embedded software from concept through bench validation.

---

### 1.2 Implement an "On My Workbench" / Active Development Card
* **Goal:** Demonstrate curiosity, continuous building, and self-direction.
* **Action Steps:**
  1. Create a compact status card directly below or adjacent to the hero section.
  2. Include 2–3 bullet points highlighting what you are actively soldering, routing, or debugging this month.
  3. Set a recurring monthly calendar reminder to refresh this card in under 3 minutes.
* **Example Content:**
  * **Layout:** Altium 4-layer power distribution board for autonomous underwater telemetry.
  * **Firmware:** Writing DMA-driven ADC sampling routines for STM32G4 in PlatformIO.
  * **Testing:** Characterizing switching noise and ripple on custom 3.3V buck regulators using a digital oscilloscope.

---

### 1.3 Streamline Header Navigation and Quick-Access Links
* **Goal:** Enable recruiters and hiring managers to locate technical evidence and contact details instantly.
* **Action Steps:**
  1. Reduce the top navigation menu to 4 essential links: **Projects**, **Leadership / Experience**, **Resume**, and **Contact**.
  2. Ensure the top navigation contains persistent direct icon links to your **GitHub**, **LinkedIn**, and **Email**.
  3. Ensure the mobile burger menu opens smoothly without obscuring key hero content.

---

## Phase 2: Project Case Study Restructuring (Core Differentiator)

### 2.1 Convert Bullet-Point Lists to Engineering Case Studies
* **Goal:** Present engineering depth, architectural decisions, and troubleshooting methodology rather than basic feature lists.
* **Action Steps:**
  1. Select your top 3 signature projects (e.g., MATE ROV telemetry hardware, STM32 student educational board, and an analog/sensor design).
  2. Structure each dedicated project page or expanded card using this four-part template:
     * **Problem & System Constraints:** Operating environment, input voltage, power budget, mechanical space limits, sampling rate targets.
     * **Architecture & Schematic Decisions:** IC selection rationale (e.g., choosing an LDO vs. switching regulator; pinout allocation and peripheral conflicts).
     * **Layout & Fabrication:** Layer stackup decisions, ground plane isolation, return path management, and component footprints.
     * **Validation & Bench Testing:** Discrepancies between LTspice simulations and physical oscilloscope measurements, bugs identified, and hardware fixes implemented.

---

### 2.2 Add Visual Hardware Proof (Schematics, Layouts, 3D Renders)
* **Goal:** Allow visitors to inspect layout hygiene, trace routing, and schematic clarity.
* **Action Steps:**
  1. Generate high-resolution SVG or vector PDF exports of your Altium schematics with legible reference designators.
  2. Capture crisp, top-down 2D PCB layout images highlighting power planes and differential trace routing.
  3. Render 3D board views in Altium/KiCad with ray tracing enabled to display realistic component population.
  4. Optional enhancement: Embed an interactive viewer (such as an embedded Altium 365 web frame or interactive Gerber viewer) for deep layout inspection.

---

### 2.3 Feature Real Bench Measurements and Debugging Logs
* **Goal:** Prove that designs work beyond software simulations and that you understand lab instruments.
* **Action Steps:**
  1. Pair LTspice simulation plots directly alongside physical oscilloscope or logic analyzer captures.
  2. Add annotations pointing to key metrics: ripple voltage ($V_{pp}$), rise/fall times, clock frequency, or step response ringing.
  3. Include a short "Lessons Learned & Revision 2 Changes" callout for every board that required rework or bodge wires.

---

### 2.4 Highlight Embedded Firmware Quality
* **Goal:** Demonstrate modern embedded software standards and hardware-software integration.
* **Action Steps:**
  1. Embed syntax-highlighted snippets for critical peripheral drivers (e.g., register-level ADC configuration, DMA transfer handling, or interrupt service routines).
  2. Link directly to specific repository files or commits on GitHub rather than just the profile root.
  3. Mention the exact toolchain used (e.g., PlatformIO, STM32CubeIDE, GCC ARM, FreeRTOS).

---

## Phase 3: Visual Polish & User Interface

### 3.1 Upgrade Hardware Photography
* **Goal:** Eliminate low-light, cluttered workbench photos that obscure build quality.
* **Action Steps:**
  1. Use diffuse, indirect lighting (natural daylight or dual desk lamps with soft diffusers) to eliminate harsh specular reflections on solder joints.
  2. Clean flux residue off PCBs using isopropyl alcohol (IPA) before photographing.
  3. Take close-up macro shots of fine-pitch ICs (QFN, LQFP) and solder fillets to showcase assembly technique.
  4. Crop photos cleanly to keep the board centered, using neutral, solid-color backgrounds (cutting mat, matte desk, or antistatic mat).

---

### 3.2 Polish Typography and Dark Mode Theme
* **Goal:** Create an engineering-forward, readable design aesthetic.
* **Action Steps:**
  1. Choose a clean sans-serif typeface for body copy (e.g., Inter, Roboto, or System UI) paired with a monospace font for technical specs and code (e.g., JetBrains Mono, Fira Code).
  2. Implement dark mode styling with high contrast (slate or dark charcoal backgrounds `#0F172A` rather than pure `#000000`, paired with off-white text `#F1F5F9`).
  3. Add accent highlights (subtle copper/amber or cyan) to draw attention to callouts, tags, and active links.

---

### 3.3 Seamless In-Browser Resume Viewing
* **Goal:** Prevent forcing users into unwanted file downloads just to view your resume.
* **Action Steps:**
  1. Embed your resume directly in the page using an interactive PDF viewer or clean SVG/HTML rendition.
  2. Provide a prominent "Download PDF" button alongside the viewer for those who want an offline copy.
  3. Ensure the PDF file name is standardized: `Yuan_Dong_Resume_EE.pdf`.

---

## Phase 4: Leadership & Multidisciplinary Balance

### 4.1 Detail Club Leadership with Quantifiable Impact
* **Goal:** Highlight communication, logistics, and organizational capabilities alongside technical skill.
* **Action Steps:**
  1. Highlight your PR & Outreach role in CWRUbotix.
  2. State tangible metrics: number of local school outreach events coordinated, FIRST robotics mentoring hours, or student members onboarded.
  3. Describe any systems or tooling improvements you introduced (e.g., automated inventory tracking, standardized onboarding workshops).

---

### 4.2 Include Personal Interests and Engineering Ethos
* **Goal:** Add human dimension and memorable personality to your engineering profile.
* **Action Steps:**
  1. Include a short "Beyond Engineering" sub-section at the bottom of your About page mentioning interests like piano or pickleball.
  2. Keep it concise (1–2 sentences) to retain focus on technical strengths while showing well-roundedness.

---

## Suggested Execution Roadmap

| Milestone | Tasks Covered | Target Timeframe |
| :--- | :--- | :--- |
| **Sprint 1: Positioning & Quick Fixes** | Hero copy rewrite, navbar updates, contact links, and resume embed. | 1–2 Days |
| **Sprint 2: Media & Visual Assets** | Clean PCB photography, schematic SVG exports, LTspice vs. scope plot captures. | 3–4 Days |
| **Sprint 3: Case Study Deep Dives** | Write structured write-ups for top 2 hardware/firmware projects. | 1 Week |
| **Sprint 4: Polish & Review** | Dark mode contrast check, mobile responsiveness test, CWRUbotix leadership metrics. | 2–3 Days |