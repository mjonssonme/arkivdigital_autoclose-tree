# Release Notes

## v1.5.0 (December 2025)

**New Features**
- Added popup UI with toggle switch
- New behavior mode: Toggle OFF reverses the Alt/Option key behavior
  - Toggle ON (default): Auto-closes tree, hold Alt to prevent
  - Toggle OFF: Tree stays open, hold Alt to close
- Settings sync across devices via Chrome storage

---

## v1.0.1 (December 2025)

**Bug Fixes**
- Fixed Alt/Option key detection (now uses `event.altKey` directly)
- Fixed text matching to use `includes()` instead of exact match, preventing breakage from whitespace variations
- Added visibility check before attempting to double-click the resizer
- Added retry mechanism (3 attempts, 250ms apart) for more reliable closing

**Improvements**
- Removed console logging in production
- Fixed grammar in extension description
- Removed unnecessary empty permissions array from manifest
- Cleaned up macOS artifacts from distribution ZIP

---

## v1.0.0 (December 2025)

**Initial Release**
- Automatically closes the tree view after clicking "Skapa person" / "Create person"
- Supports both Swedish and English UI
- Hold Alt/Option key while clicking to prevent auto-close
- Works with both top header button and bottom form button
- Targets arkivdigital.se domain only
