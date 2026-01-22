# Tauri + React + TypeScript – CSS Limitations and Optimizations (100% ChatGPT written: Too lazy to make proper example!)

This project demonstrates building a desktop application with **Tauri**, **React**, and **TypeScript**, with a focus on modern CSS features such as `backdrop-filter`. It highlights the limitations developers may encounter, particularly on **Linux using WebKitGTK**, and offers guidance for cross-platform CSS optimizations.

## WebKitGTK Limitations

Tauri uses **WebKitGTK** as the web renderer on Linux. While WebKitGTK is sufficient for most web content, it has **notable limitations with modern CSS**:

- `backdrop-filter` and other filter effects often **do not render**.
- Complex layering, `mix-blend-mode`, and transparency effects may be **ignored or rendered incorrectly**.
- Animations, transitions, and shadows can **perform poorly** or appear inconsistently.
- Font rendering may differ from Chromium-based browsers, affecting layout and readability.

These limitations stem from WebKitGTK being **less fully-featured than modern Chromium engines** and often lacking GPU acceleration for certain effects.

---

## Common CSS Issues in Tauri

Even outside `backdrop-filter`, developers should be aware of these potential problems:

1. **Translucent backgrounds**  
   - Use `rgba()` or `hsla()` instead of relying solely on opacity.  
   - Avoid critical UI effects that depend on `backdrop-filter` on Linux.

2. **Animations and transitions**  
   - Keep animations simple to reduce performance issues in WebKitGTK.  

3. **Font rendering**  
   - Prefer system fonts or bundle fonts directly with the app.  
   - Use `-webkit-font-smoothing: antialiased` to improve clarity.

4. **Responsive layouts**  
   - Test layouts across Linux, Windows, and macOS, as rendering may vary.  

5. **Layering and stacking contexts**  
   - Complex `z-index` usage with blur or transparency can cause flickering or ignored effects.

This README highlights the **challenges of using advanced CSS in Tauri on Linux** and provides practical guidance for developing a cross-platform, visually consistent application.
