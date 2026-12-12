# [1.3.0](https://github.com/isubroto/datekit/compare/v1.2.0...v1.3.0) (2026-12-12)

### Features

* add overflow handling for date parsing ([33f2551](https://github.com/isubroto/datekit/commit/33f2551fce5279409ca448f1adf7edb847ebdea8))
* add rounding modes and improve date input handling ([a9f6f5e](https://github.com/isubroto/datekit/commit/a9f6f5e71cfcd09dd73b84480d661394f2097ef9))
* enhance timezone handling and deprecate timezone config in DateKit 1.x ([b55cc05](https://github.com/isubroto/datekit/commit/b55cc0506277040da9a6c41bd2026a91c2774c31))

# [1.2.0](https://github.com/isubroto/datekit/compare/v1.1.0...v1.2.0) (2026-03-09)


### Features

* add locales, robust parsing, tz and duration fixesAdd10 new built-in locales (fr, de, hi, ur, ru, plus others) andregister them in the locales index so consumers can use many languagesincluding RTL support (ar, ur). Update README to document13 locales andparsing/DateRange features. ([2afc5df](https://github.com/isubroto/datekit/commit/2afc5dfcc68fe1d42802c4382151d032dbf11cf9))

# [1.1.0](https://github.com/isubroto/datekit/compare/v1.0.0...v1.1.0) (2025-12-28)


### Features

* **DateKit:** Add support for Date and timestamp inputs ([456b4d3](https://github.com/isubroto/datekit/commit/456b4d36390c69b30fc7ddc912be1f3e9c5f0d68))

# 1.0.0 (2025-12-28)


### Features

* addANA timezone support,, and locales ([fe20904](https://github.com/isubroto/datekit/commit/fe20904257ef7de9920a0c2f25fa50e870ff2a62))
* **format:** add formatZonedDate static and instance APIs ([bc20e52](https://github.com/isubroto/datekit/commit/bc20e5211510d2df8ed421cba2ebaa03d8459a3b))
* **project:** Configure semantic-release and enhance package metadata ([2a1228f](https://github.com/isubroto/datekit/commit/2a1228f5a0b9336c69e3452f0d5221e4371663a9))
* **tests:** add timezone test script and improve output ([5680f23](https://github.com/isubroto/datekit/commit/5680f23ede1d799df97892d7fd09a8bbbff2338a))

# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2024-12-29

### Added
- Initial release of DateKit
- DateKit class with 70+ methods for date manipulation
- Duration class for time span calculations
- IANA timezone support with `formatInTimezone`, `convertTimezone`, `fromTimezone`
- Timezone-preserving formatting with `formatFromTimezoneString` and `formatZonedDate`
- Business day calculations with holiday support
- Locale support (English, Spanish built-in)
- Chainable, immutable API
- Full TypeScript support
