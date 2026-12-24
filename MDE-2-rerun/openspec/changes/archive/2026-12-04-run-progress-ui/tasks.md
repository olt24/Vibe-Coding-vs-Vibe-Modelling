## 1. Components

- [x] 1.1 `RunProgress.gui` with its Java class and styles (D2–D4, D6)
- [x] 1.2 `RunBanner.gui` with its Java class and styles: active banner, ended message, hidden "Open results" (D5, D6)

## 2. Pages

- [x] 2.1 Banner in `NavContainer`, full progress block on the simulation page; `gui2java2ts` sync (D1)

## 3. Tests and verification

- [x] 3.1 SimulatedGUI tests on both pages: backend sets the run active with elapsed and total, the client shows the banner and 50 %; rounding down; counts; ended message; nothing without a run
- [x] 3.2 `gradle build -x testApp` passes
- [x] 3.3 In a real browser: a 5 min run at s = 20 shows a growing bar and the banner on both pages until it ends, then the ended message; screenshot of the layout
