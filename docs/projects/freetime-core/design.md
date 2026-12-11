# Design & Liquid Glass

Freetime Core 4.2.0 uses **Material 3 Expressive + Material You** as the shared Android UI foundation. The Design module no longer acts as a separate Material-free component framework.

## App theme

Use Material 3 components directly and wrap the application with `AppTheme`:

```kotlin
AppTheme(
    themeMode = ThemeMode.AUTO_TIME,
    floatingBottomNavigationGlassEnabled = true,
) {
    AppContent()
}
```

The shared theme provides Material 3 Expressive motion, Material You dynamic colors on Android 12+, regular color schemes on older versions, and `SYSTEM`, `LIGHT`, `DARK`, `OLED` and `AUTO_TIME` modes.

The default automatic schedule uses light mode from 07:00 and dark mode from 19:00.

## Adaptive navigation, status and accessibility

- `DesignAdaptiveNavigation` selects a bottom bar below 600 dp, a rail from 600 dp and a permanent drawer from 840 dp. Supply the full available width and stable destination IDs. The host owns selection, routes, Back and system/IME insets. A missing selection is not silently replaced. Only the compact layout can opt into the floating glass capsule.
- `DesignStatusContent` renders `Loading`, `Empty`, `Offline` or `Error` inline. Supply localized text and, if needed, both an action label and callback. The host determines state and handles retries.
- `ProvideDesignAccessibility` applies host-owned `DesignAccessibilitySettings` to participating components. Reduced transparency, reduced motion or high contrast suppresses glass optics in favor of opaque fallbacks. Reduced motion also makes the loading state static. This does not detect OS preferences, replace the Material color scheme or disable all animations.

See the pinned [Design guide](https://github.com/FreetimeMaker/Freetime-Core/blob/09ed762aad52205e4260159fc71c369584004cd9/Design/README.md) for integration examples.

## App-owned theme templates

Introduced in 3.1.0 and retained in 4.2.0, the copyable templates are under `com.freetime.design.templates.material3` and `com.freetime.design.templates.expressive`. The former uses classic `MaterialTheme`, the latter `MaterialExpressiveTheme` and expressive motion. Both separate colors, typography, shapes and theme composition, with light/dark previews and optional Freetime adapters that disable navigation glass.

The templates use Material defaults as starting values, make Material You opt-in and leave scheduling/OLED behavior to the app. They do not change the root `AppTheme` defaults. Their source guide is in `Design/src/commonMain/kotlin/com/freetime/design/templates/README.md`. Maintainers can compile-check them with `sh gradlew :Design:checkTemplates`.

Material You is Android-only. Desktop uses regular light/dark schemes. Theme APIs live in shared `commonMain`; platform color/time implementations supply the differences.

## Liquid Glass

In the default `AppTheme` path, Liquid Glass is reserved for the floating bottom navigation. Cards, dialogs, buttons, text fields, top bars and normal content surfaces should use Material 3 Expressive.

```kotlin
FloatingBottomNavigationGlassRoot(
    source = { AppBackground() },
) {
    FloatingBottomNavigationBar(
        items = tabs,
        selectedItemIndex = selectedIndex,
        onItemSelected = { selectedIndex = it },
        searchItem = searchItem,
        onSearchSelected = ::openSearch,
    )
}
```

The navigation layout uses a 64dp capsule, a 56dp sliding frosted selection pill, up-to-96dp tabs, 6dp inset and an optional separate 56dp circular search action.

## Disabling glass

The global setting is exposed through `LocalFloatingBottomNavigationGlassEnabled`. Apps that own their Material theme can provide only this setting:

```kotlin
ProvideFloatingBottomNavigationGlass(
    enabled = settings.floatingBottomNavigationGlassEnabled
) {
    AppContent()
}
```

When disabled, the navigation automatically falls back to Material styling.

## Migrating from 2.x

Remove generic glass APIs including `Modifier.liquidGlass()`, `Modifier.liquidGlassCapsule()`, `Modifier.liquidGlassCircle()`, `LiquidGlassContainer`, `LiquidGlassIconButton`, `LiquidGlassRoot`, `LocalLiquidGlassEnabled` and `ProvideLiquidGlass`.

Replace them with Material 3 surfaces and use the dedicated floating navigation glass APIs only where appropriate.

## Explicit full-glass templates

The separate `templates.material3glass`, `templates.expressiveglass` and `templates.fullglass` packages opt into glass content surfaces. They do not change the default theme rule or automatically restyle existing Material components. Keep caller-owned navigation state, insets and scroll behavior when using template wrappers. See the [source guide](https://github.com/FreetimeMaker/Freetime-Core/blob/09ed762aad52205e4260159fc71c369584004cd9/Design/README.md) for the larger template API.

The navigation snippet above assumes host-owned `tabs`, `selectedIndex`, `searchItem`, background content and callbacks; it is a wiring fragment, not a complete screen. For a runnable implementation use the [local sample](./getting-started.md#getting-started-local-sample-targets).

Source check **2026-12-11**: [shared theme](https://github.com/FreetimeMaker/Freetime-Core/blob/09ed762aad52205e4260159fc71c369584004cd9/Design/src/commonMain/kotlin/com/freetime/design/Theme.kt) and [sample wiring](https://github.com/FreetimeMaker/Freetime-Core/blob/09ed762aad52205e4260159fc71c369584004cd9/Sample/src/commonMain/kotlin/com/freetime/sample/SampleApp.kt). No compilation or visual testing was performed; see the [review limits](./index.md#freetime-core-source-review).
