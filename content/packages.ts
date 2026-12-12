import { desktopPackageDocs } from "@/content/desktop-mvvmexpress";

export type PackageGroup =
  | "Catalog"
  | "Application framework"
  | "Location & network"
  | "Background & sync"
  | "HTTP & APIs"
  | "Security & identity"
  | "Device & UX"
  | "App services"
  | "Observability"
  | "Voice"
  | "Shared libraries";

export interface PackageGuideLinks {
  technical: string;
  integration: string;
  comparison?: string;
  technicalSummary?: string;
  integrationSummary?: string;
  comparisonSummary?: string;
}

export interface PackageDoc {
  slug: string;
  name: string;
  title: string;
  subtitle: string;
  description: string;
  github: string;
  nuget: string | null;
  language: string | null;
  category: "suite" | "maui-plugin" | "wpf-plugin" | "avalonia-plugin" | "uno-plugin" | "winui-plugin" | "shared-library";
  group: PackageGroup;
  tags: string[];
  abstract: string;
  capabilities: string[];
  sample?: string;
  version?: string;
  releaseNotes?: string[];
  prerelease?: boolean;
  installPackages?: string[];
  guides?: PackageGuideLinks;
}

export const packageGroups: PackageGroup[] = [
  "Catalog",
  "Application framework",
  "Location & network",
  "Background & sync",
  "HTTP & APIs",
  "Security & identity",
  "Device & UX",
  "App services",
  "Observability",
  "Voice",
  "Shared libraries",
];

export const packages: PackageDoc[] = [
  {
    "slug": "maui-essentials",
    "name": "MauiEssentials",
    "title": "MauiEssentials (NugetWorld)",
    "subtitle": "Catalog of production .NET MAUI plugins",
    "description": "A curated catalog of Android/iOS .NET MAUI plugins — each in its own repository, referenced as git submodules — covering location, networking, sync, local storage, security, BLE, classic Bluetooth serial, NFC, printing, video, TLS pinning, VoIP, and observability. Six shared libraries (Guard, DataMask, TimeKit, Identifiers, Result, ObjectKit) target net8.0, net9.0, net10.0, and net11.0 and are not Plugin.Maui.* packages. MVVMExpress, HttpForge, LeakAnalyser, LocalStore, VideoPipeline, and TlsPin also target Mac Catalyst and Windows.",
    "github": "https://github.com/nuvyntralabs/MauiEssentials",
    "nuget": null,
    "language": null,
    "category": "suite",
    "group": "Catalog",
    "tags": [
      ".NET MAUI",
      "NuGet",
      "Catalog",
      "Android",
      "iOS"
    ],
    "abstract": "MauiEssentials (published as NugetWorld) is the public index for a family of .NET MAUI plugins aimed at field, enterprise, and always-connected mobile apps. Instead of a single mega-package, each capability lives in its own repository and NuGet package, then is composed here as git submodules so teams can adopt only what they need. Fourteen plugins shipped hardened 1.x NuGet releases on 3 September 2026 (351 tests) — DeepLinks, PushRouter, SmartUpload, and FeatureFlags are fail-closed by default.",
    "capabilities": [
      "Location, tracking, reverse geocoding, and circular geofences (GeoLocator, Geofence).",
      "Real internet, captive portals, layered connectivity diagnostics, typed REST clients (HttpForge), and TLS / SPKI pinning (TlsPin).",
      "Room-style local store (SQLite, NuvexaDB, Realm, LiteDB, and more), background jobs, durable queues, failed-call retry, chunked uploads, and offline-first sync.",
      "Device identity, fingerprint, NFC, BLE peripherals, classic Bluetooth serial, permissions, feature flags, and deep links.",
      "Secure storage, sessions, app lock, one-shot biometric, screenshot guard, file vault, and media / video pipelines.",
      "Share, clipboard, keyboard, printing, form validation, orientation lock, and keep-awake.",
      "VoIP session model, app updates, store review, local notifications, diagnostics, performance, leak detection, and telemetry.",
      "Hardened 1.x wave (3 September 2026): fail-closed deep links and push routes, HTTPS-only uploads and remote flags, encrypted API offline queue.",
      "Developer CLIs: MauiDev 1.2.4, Nuvyn 1.2.1, NuvLoc 1.1.3, maui-perf 1.0.9, and maui-pulse 1.0.2 share a 4-hour interactive nuget.org update check. Nuvyn init / adopt / check compose maui-dev doctor --path without --no-update-check. nuvyn adopt attaches the slash chain to an existing MAUI app without rewriting the host. NuvLoc diffs sibling .resx files from i18n.json (BCP-47 languages); the coding agent translates — no vendor API key.",
      "Shared libraries at 0.1.2, source only: Guard, DataMask, TimeKit, Identifiers, Result, and ObjectKit. net8.0, net9.0, net10.0, and net11.0. No UseX. Not on nuget.org yet."
    ]
  },
  {
    "slug": "plugin-maui-mvvmexpress",
    "name": "Plugin.Maui.MVVMExpress",
    "title": "MVVMExpress",
    "subtitle": "Modular MVVM for MAUI — ViewModels, async state, Shell or NavigationPage, dialogs",
    "description": "A modular MVVM framework for .NET MAUI on Android, iOS, Mac Catalyst, and Windows (single-window): observable models, async commands, bindable AsyncState, lifecycle-aware cancellation, typed Shell or NavigationPage navigation, dialogs, toast, validation, pagination, forms, Reactive, and source generators. 1.3.0 ships Phases 8–10 on the 1.0 SemVer lock — one registration path, analyzers, modules, modal stack, sibling host adapters, SectionHostView, MvvmSearch, and ILLink roots.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.MVVMExpress",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.MVVMExpress",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Application framework",
    "tags": [
      ".NET MAUI",
      "MVVM",
      "ViewModel",
      "C#",
      "Mac Catalyst",
      "Windows",
      "VS Code",
      "Visual Studio"
    ],
    "abstract": "MVVMExpress is the application shell for production MAUI apps on Android, iOS, Mac Catalyst, and Windows (single-window). CommunityToolkit.Mvvm covers properties and commands, Prism.Maui covers page navigation (not Shell), and ReactiveUI covers observable pipelines. A field or enterprise app often needs all three plus bindable async state, lifecycle-aware cancellation, and typed navigation — without taking three overlapping frameworks. Core targets net10.0 and net11.0 and does not reference MAUI. Current NuGet is 1.3.1: Phases 8–10 on the 1.0 SemVer lock. Scaffold with Plugin.Maui.MVVMExpress.Templates (dotnet new mvvmexpress / mvvmexpress-page), or install the MVVMExpress listings on the Visual Studio Code and Visual Studio Marketplaces — the extensions pin the same 1.3.1 pack. 1.0.0 remains the SemVer lock: UseAuth<TChallenge>() wraps GuardedNavigator, pages are constructed on IMainThread, UseNavigationPage and UseShell are equal hosts, generated [RegisterView] maps apply without a required Map callback, SectionHostView binds tabs in place, and SnapshotCollection loads a list once. Capability work (captive portal, HTTP cache, offline sync, form XAML, flags, deep links) stays in focused MauiEssentials plugins on Android and iOS; UseDeepLinks and UseSecureSessionAuth compose them and fail closed if the sibling is missing.",
    "version": "1.3.1",
    "releaseNotes": [
      "1.3.1. Adds .NET 11 targets alongside .NET 10. Core stays free of MAUI. No API change.",
      "1.3.0. Phases 8–10. One registration path, [NotifyDependsOn], analyzers, CommunityToolkit ViewModel interop, IModule / AddModule, modal stack, UseDeepLinks / UseSecureSessionAuth, SectionHostView, MvvmSearch, ILLink roots, 1.0 contract tests.",
      "Marketplace IDE wrappers are 1.3.1. The dotnet new scaffold still references the 1.3.0 packages.",
      "1.0.0 remains the SemVer lock. Public 1.x APIs stay source-compatible. Breaking changes wait for 2.0.0."
    ],
    "capabilities": [
      "ObservableModel, ViewModel lifecycle, and ViewModelCancellationToken cancelled on dispose.",
      "Sync and async commands with UI-thread marshal, weak CanExecuteChanged, no-throw ICommand.Execute, timeout, retry, debounce, and throttle.",
      "Host / Navigation / Dialogs on Android, iOS, Mac Catalyst, and Windows (single-window). Sibling adapters stay Android + iOS.",
      "UseNavigationPage + ResetAsync / ReplaceRootAsync (replaces window.Page with a NavigationPage). UseShell is an equal host for flyout, tabs, and // routes.",
      "Navigators hop to IMainThread before new Page() or Shell.GoToAsync. Off-thread factories throw. PushModalAsync / PopModalAsync on IPageNavigator.",
      "SectionHostView + SectionHostViewModel in-place tabs, SnapshotCollection load-once lists, MvvmSearch + SearchQuery.CommittedText.",
      "FormViewModel.Bind, dirty confirm, SubmitAsync, MustMatch, undo/redo.",
      "UseAuth<TChallenge>() / AddAuth<TChallenge>() wraps GuardedNavigator. UseSecureSessionAuth() is the production adapter (fail closed).",
      "UseDeepLinks() maps a URI onto INavigator, [Route], and the auth challenge. Missing sibling throws.",
      "MauiNotifier toast via Window.AddOverlay — never wraps Page.Content.",
      "[Notify], [NotifyDependsOn], [RegisterView] page maps, ModuleInitializer routes, [PersistState], and [RequiresAuth].",
      "IModule / AddModule<T>() for feature-team registration. Convention scan is not a supported 1.3 path (MVVME010).",
      "Analyzers MVVME001–003 and MVVME010–013 in the SourceGenerators pack.",
      "CoalescingDispatcher for inbox / hub handlers. IMainThread is the only marshal API in ViewModels.",
      "Testing package: LeakProbe (including Button + pop page), ScaleProfile, FakeDialogs, FakeNavigator, ScopedNavigator, 1.0 Contract.Tests.",
      "Adapters for NetworkMonitor, ApiCache, OfflineSync, SecureSession, FormValidation, FeatureFlags, and DeepLinks.",
      "dotnet new mvvmexpress and mvvmexpress-page via Plugin.Maui.MVVMExpress.Templates.",
      "VS Code (Create New App / Add Page) and Visual Studio 2022+ (Tools → MVVMExpress; File → New → Project) Marketplace wrappers."
    ],
    "prerelease": false,
    "installPackages": [
      "Plugin.Maui.MVVMExpress.Core",
      "Plugin.Maui.MVVMExpress"
    ],
    "guides": {
      "technical": "/packages/plugin-maui-mvvmexpress/docs/",
      "integration": "/packages/plugin-maui-mvvmexpress/integration/",
      "comparison": "/packages/plugin-maui-mvvmexpress/comparison/",
      "technicalSummary": "ViewModels, commands, DI, messaging, NavigationPage or Shell, modules, chat host, forms, generators, analyzers, project template, IDE extensions, and the shipped 1.3.0 roadmap.",
      "integrationSummary": "dotnet new mvvmexpress, VS Code or Visual Studio Marketplace extensions, install 1.3.1 into an existing app, first screen, UseNavigationPage vs UseShell, Playground clone, FakeNavigator / LeakProbe, forms, generators, and adapters."
    }
  },
  {
    "slug": "plugin-wpf-mvvmexpress",
    "name": "Plugin.Wpf.MVVMExpress",
    "title": "MVVMExpress",
    "subtitle": "Modular MVVM for WPF — ViewModels, async state, Frame navigation, dialogs",
    "description": "A modular MVVM framework for WPF on .NET 11: observable models, async commands, bindable AsyncState, lifecycle-aware cancellation, typed Frame navigation, dialogs, AdornerLayer toast, validation, pagination, forms, and a testing package. 1.0.0 is the first stable WPF family — independent of Plugin.Maui.MVVMExpress, with the same Core contract and no Shell host.",
    "github": "https://github.com/nuvyntralabs/Plugin.Wpf.MVVMExpress",
    "nuget": "https://www.nuget.org/packages/Plugin.Wpf.MVVMExpress",
    "language": "C#",
    "category": "wpf-plugin",
    "group": "Application framework",
    "tags": [
      "WPF",
      "MVVM",
      "ViewModel",
      "C#",
      "Windows",
      "VS Code",
      "Visual Studio"
    ],
    "abstract": "WPF MVVMExpress is the application shell for production WPF apps on Windows. CommunityToolkit.Mvvm covers properties and commands, Prism covers regions, and ReactiveUI covers observable pipelines. A desktop app often needs all three plus bindable async state, lifecycle-aware cancellation, and typed Frame navigation — without taking three overlapping frameworks. Core targets net11.0 and does not reference WPF or MAUI. Host / Navigation / Dialogs target net11.0-windows10.0.17763.0. Current NuGet is 1.0.1. Scaffold with Plugin.Wpf.MVVMExpress.Templates (dotnet new wpf-mvvmexpress / wpf-mvvmexpress-page), or install the WPF MVVMExpress listings on the Visual Studio Code and Visual Studio Marketplaces. This is not Plugin.Maui.MVVMExpress: there is no PackageReference between the families. UseWpfMvvmExpress registers DispatcherMainThread and WpfWindowContext. UseFrameNavigation maps ViewModels onto a Frame named NavigationHost. UseAuth<TChallenge>() wraps GuardedNavigator. Toasts draw on AdornerLayer. Source generators, Reactive, Shell, UseDeepLinks, and UseSecureSessionAuth are out of 1.0.",
    "version": "1.0.1",
    "releaseNotes": [
      "1.0.1. Moves the WPF family onto .NET 11. Core targets net11.0. Host, Navigation, and Dialogs target net11.0-windows10.0.17763.0.",
      "1.0.0. First stable WPF family. Frame navigation, dialogs, validation, pagination, templates, and Visual Studio Code / Visual Studio wrappers.",
      "Templates and Marketplace IDE wrappers pin Plugin.Wpf.MVVMExpress.Templates 1.0.0.",
      "Independent of Plugin.Maui.MVVMExpress. Core contract aligns with MAUI 1.3; a ViewModel ports with a namespace swap. Breaking changes wait for 2.0.0."
    ],
    "capabilities": [
      "ObservableModel, ViewModel lifecycle, and ViewModelCancellationToken cancelled on dispose.",
      "Sync and async commands with UI-thread marshal, weak CanExecuteChanged, no-throw ICommand.Execute, timeout, retry, debounce, and throttle.",
      "UseWpfMvvmExpress + DispatcherMainThread + WpfWindowContext. Loaded / Unloaded lifecycle on navigated views.",
      "UseFrameNavigation + ResetAsync / ReplaceRootAsync on a Frame named NavigationHost. There is no Shell host.",
      "Navigators hop to IMainThread before constructing a Page or UserControl. Off-thread factories throw.",
      "Modal views open as owned Windows. One INavigator per Window — first-class multi-window.",
      "SectionHostView + SectionHostViewModel in-place tabs, SnapshotCollection load-once lists, MvvmSearch + SearchQuery.CommittedText.",
      "FormViewModel.Bind, WpfFormViewModel (INotifyDataErrorInfo), dirty confirm, SubmitAsync, MustMatch, undo/redo.",
      "UseAuth<TChallenge>() / AddAuth<TChallenge>() wraps GuardedNavigator. Register IAuthState yourself.",
      "WpfNotifier toast via AdornerLayer — never wraps Window.Content. Wrap the tree in AdornerDecorator.",
      "IModule / AddModule<T>() for feature-team registration.",
      "CoalescingDispatcher for inbox / hub handlers. IMainThread is the only marshal API in ViewModels.",
      "Testing package: LeakProbe, ScaleProfile, FakeDialogs, FakeNavigator, ScopedNavigator.",
      "dotnet new wpf-mvvmexpress and wpf-mvvmexpress-page via Plugin.Wpf.MVVMExpress.Templates.",
      "VS Code (Create New App / Add Page) and Visual Studio 2022+ (Tools → WPF MVVMExpress; File → New → Project) Marketplace wrappers."
    ],
    "prerelease": false,
    "installPackages": [
      "Plugin.Wpf.MVVMExpress.Core",
      "Plugin.Wpf.MVVMExpress",
      "Plugin.Wpf.MVVMExpress.Navigation",
      "Plugin.Wpf.MVVMExpress.Dialogs"
    ],
    "guides": {
      "technical": "/packages/plugin-wpf-mvvmexpress/docs/",
      "integration": "/packages/plugin-wpf-mvvmexpress/integration/",
      "comparison": "/packages/plugin-wpf-mvvmexpress/comparison/",
      "technicalSummary": "ViewModels, commands, DI, messaging, Frame navigation, modules, chat host, forms, project template, IDE extensions, and the shipped 1.0.0 roadmap.",
      "integrationSummary": "dotnet new wpf-mvvmexpress, VS Code or Visual Studio Marketplace extensions, install 1.0.0 into an existing app, first screen, UseFrameNavigation, Playground clone, FakeNavigator / LeakProbe, forms, and adapters."
    }
  },
  ...desktopPackageDocs,
  {
    "slug": "plugin-maui-geolocator",
    "name": "Plugin.Maui.GeoLocator",
    "title": "Plugin.Maui.GeoLocator",
    "subtitle": "On-demand location, tracking, and reverse geocoding",
    "description": "A .NET MAUI location plugin for Android and iOS covering single fixes, continuous tracking, and reverse geocoding for field and mapping apps.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.GeoLocator",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.GeoLocator",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Location & network",
    "tags": [
      ".NET MAUI",
      "GPS",
      "Geocoding",
      "C#"
    ],
    "abstract": "Plugin.Maui.GeoLocator gives MAUI apps a single API for on-demand location, continuous tracking, and reverse geocoding on Android and iOS. It is designed for field operations where a reliable last-known position and a clean tracking session matter more than a thin wrapper around the platform location manager.",
    "version": "1.0.9",
    "releaseNotes": [
      "1.0.9. Adds .NET 11 targets. Current nuget.org pack."
    ],
    "capabilities": [
      "Single location request with accuracy intent.",
      "Continuous tracking suitable for trip and survey routes.",
      "Reverse geocoding of captured coordinates.",
      "Android and iOS targets for .NET MAUI."
    ]
  },
  {
    "slug": "plugin-maui-geofence",
    "name": "Plugin.Maui.Geofence",
    "title": "Plugin.Maui.Geofence",
    "subtitle": "Circular geofence enter, exit, and dwell (max 20)",
    "description": "Circular geofence enter / exit / dwell (max 20 regions) for depot, site, and attendance apps on Android and iOS. Not a GPS tracker — use GeoLocator for a current fix.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.Geofence",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.Geofence",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Location & network",
    "tags": [
      ".NET MAUI",
      "Geofence",
      "Location",
      "C#"
    ],
    "abstract": "Plugin.Maui.Geofence is a circular-region monitor for MAUI on Android and iOS. It is not a GPS tracker. GeoLocator answers where the device is now. This plugin answers when the user enters, exits, or dwells in up to 20 named regions. Android uses Play Services GeofencingClient. Regions persist across process death. iOS uses CLCircularRegion plus a location delegate. Invalid radius or empty ids fail closed.",
    "version": "1.1.1",
    "releaseNotes": [
      "1.1.1. Adds .NET 11 targets alongside .NET 10. .NET 11 Android requires API 24. No API change.",
      "1.1.0. Android GeofencingClient + persist across process death. iOS enter/exit delegate. Raise() remains for samples.",
      "1.0.3. NuGet description and README / CHANGELOG / AGENTS / llms.txt aligned with the current API.",
      "1.0.2. nuget.org pack.",
      "1.0.1. nuget.org pack.",
      "1.0.0. First stable release. Max 20 regions, enter / exit / dwell, Raise() for tests and samples."
    ],
    "capabilities": [
      "Add, list, and remove circular regions (max 20).",
      "Enter, exit, and optional dwell transitions.",
      "OS transitions queue until a Transition subscriber is attached.",
      "Denied / NotSupported when location permission or Play services are missing.",
      "Raise() so samples and tests can simulate a transition.",
      "Android GeofencingClient; iOS CLCircularRegion. Persists across process death. Not a Maps SDK."
    ]
  },
  {
    "slug": "plugin-maui-network-monitor",
    "name": "Plugin.Maui.NetworkMonitor",
    "title": "Plugin.Maui.NetworkMonitor",
    "subtitle": "Real internet availability, not just 'connected'",
    "description": "Reports validated public internet, captive portals, offline and local-only states, and Wi-Fi versus cellular transitions on Android and iOS.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.NetworkMonitor",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.NetworkMonitor",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Location & network",
    "tags": [
      ".NET MAUI",
      "Connectivity",
      "Captive Portal",
      "C#"
    ],
    "abstract": "Plugin.Maui.NetworkMonitor answers a question MAUI Connectivity cannot: does this device actually have public internet? It watches native path changes, classifies Wi-Fi versus cellular, and uses HTTP probes plus Android captive-portal signals to distinguish validated internet, hotel/airport sign-in pages, local-only networks, and true offline.",
    "version": "1.0.8",
    "releaseNotes": [
      "1.0.8. Adds .NET 11 targets alongside .NET 10. .NET 11 Android requires API 24. No API change.",
      "Authors and MIT license metadata on the NuGet package. No API change."
    ],
    "capabilities": [
      "Validated public internet versus OS 'connected' flags.",
      "Captive-portal detection for guest and venue Wi-Fi.",
      "Wi-Fi ↔ mobile transport transition events.",
      "Manual refresh for pull-to-retry and diagnostics screens."
    ]
  },
  {
    "slug": "plugin-maui-background-tasks",
    "name": "Plugin.Maui.BackgroundTasks",
    "title": "Plugin.Maui.BackgroundTasks",
    "subtitle": "One-time and periodic work on JobScheduler / BGTaskScheduler",
    "description": "Schedules one-time and periodic background work on Android JobScheduler and iOS BGTaskScheduler from a shared MAUI API.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.BackgroundTasks",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.BackgroundTasks",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Background & sync",
    "tags": [
      ".NET MAUI",
      "Background",
      "JobScheduler",
      "C#"
    ],
    "abstract": "Plugin.Maui.BackgroundTasks wraps Android JobScheduler and iOS BGTaskScheduler behind one MAUI registration so apps can schedule one-time and periodic work without owning two platform schedulers. It is the OS-facing counterpart to Plugin.Maui.JobQueue, which owns durable in-app work items.",
    "version": "1.0.8",
    "releaseNotes": [
      "1.0.8. Adds .NET 11 targets. Current nuget.org pack.",
      "Android JobService logs handler exceptions. OperationCanceledException is a cancelled run and is not retried."
    ],
    "capabilities": [
      "One-time deferred work.",
      "Periodic background work.",
      "Android and iOS native schedulers from one registration.",
      "Logged Android job failures; cancellation is not retried."
    ]
  },
  {
    "slug": "plugin-maui-job-queue",
    "name": "Plugin.Maui.JobQueue",
    "title": "Plugin.Maui.JobQueue",
    "subtitle": "Durable SQLite task queue with retry and dead letter",
    "description": "A durable in-app job queue backed by SQLite, with named queues, retry/backoff, network constraints, and a dead-letter path.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.JobQueue",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.JobQueue",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Background & sync",
    "tags": [
      ".NET MAUI",
      "SQLite",
      "Queue",
      "C#"
    ],
    "abstract": "Plugin.Maui.JobQueue is a durable SQLite-backed task queue for MAUI. Jobs are registered by type, can require network, retry with backoff, and land in a dead-letter path when they exhaust attempts — so photo uploads and sync units survive app kills. It is not a local document store — use Plugin.Maui.LocalStore for Room-style CRUD.",
    "version": "1.0.9",
    "releaseNotes": [
      "1.0.9. Adds .NET 11 targets alongside .NET 10. .NET 11 Android requires API 24. No API change.",
      "1.0.8. Documented pack artifact matches the shipped package. No API change."
    ],
    "capabilities": [
      "Durable jobs across process death.",
      "Retry with backoff and dead-letter isolation.",
      "Named queues (for example uploads versus analytics).",
      "Network-required jobs that wait for a real connection."
    ]
  },
  {
    "slug": "plugin-maui-smart-upload",
    "name": "Plugin.Maui.SmartUpload",
    "title": "Plugin.Maui.SmartUpload",
    "subtitle": "Chunked, resumable uploads with process-death recovery",
    "description": "Chunked, resumable file uploads for MAUI with retry and recovery after the process is killed mid-transfer.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.SmartUpload",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.SmartUpload",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Background & sync",
    "tags": [
      ".NET MAUI",
      "Upload",
      "Resumable",
      "C#"
    ],
    "abstract": "Plugin.Maui.SmartUpload implements chunked, resumable uploads for MAUI so large field photos and documents can survive flaky networks and process death. Progress is persisted; the next attempt continues instead of restarting from byte zero.",
    "version": "1.0.8",
    "releaseNotes": [
      "1.0.8. Adds .NET 11 targets. Current nuget.org pack. Upload endpoints must be https (RequireHttps = true). Set RequireHttps = false only for local development."
    ],
    "capabilities": [
      "Chunked uploads.",
      "Resume after crash or kill.",
      "Retry on transient failures.",
      "HTTPS endpoints by default; opt out only for local development.",
      "Integration point for processed media pipelines."
    ]
  },
  {
    "slug": "plugin-maui-device-session",
    "name": "Plugin.Maui.DeviceSession",
    "title": "Plugin.Maui.DeviceSession",
    "subtitle": "Device, installation, and analytics session identity",
    "description": "Stable device, installation, and analytics session identifiers for MAUI apps — the identity layer other plugins can attach to telemetry.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.DeviceSession",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.DeviceSession",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Security & identity",
    "tags": [
      ".NET MAUI",
      "Identity",
      "Analytics",
      "C#"
    ],
    "abstract": "Plugin.Maui.DeviceSession provides device, installation, and analytics session identity for MAUI. Crash reports, sync batches, and API traces need a stable subject that is not the user's account and is not a raw advertising ID.",
    "version": "1.0.7",
    "releaseNotes": [
      "1.0.7. Adds .NET 11 targets alongside .NET 10. .NET 11 Android requires API 24. No API change.",
      "IDs stay in Preferences. Set UseSecureStorage = true for a higher-assurance store. Identifiers are not secrets."
    ],
    "capabilities": [
      "Stable installation identity.",
      "Analytics session grouping.",
      "A shared subject for health, crash, and sync events.",
      "Optional SecureStorage-backed identity store."
    ]
  },
  {
    "slug": "plugin-maui-offline-sync",
    "name": "Plugin.Maui.OfflineSync",
    "title": "Plugin.Maui.OfflineSync",
    "subtitle": "Offline-first local writes with queued sync and conflicts",
    "description": "Offline-first local writes, a queued sync engine, and conflict resolution for MAUI apps that must work without a network.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.OfflineSync",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.OfflineSync",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Background & sync",
    "tags": [
      ".NET MAUI",
      "Offline-First",
      "Sync",
      "C#"
    ],
    "abstract": "Plugin.Maui.OfflineSync is an offline-first sync layer for MAUI: writes land locally, a queue ships them when the network is real, and conflicts are resolved instead of last-write-wins by accident. It is built for field apps that cannot block the user on connectivity. It is not a local CRUD API — use Plugin.Maui.LocalStore when the host needs Room-style insert / find / replace / delete across SQLite, NuvexaDB, or another engine.",
    "version": "1.0.11",
    "releaseNotes": [
      "1.0.11. Adds .NET 11 targets. Current nuget.org pack.",
      "Auto-sync isolates failures so a failed push does not crash the process. Subscribe to SyncCompleted / StatusChanged when the UI must surface errors. Android JobFinished is null-safe."
    ],
    "capabilities": [
      "Offline-first local persistence.",
      "Queued synchronization when connectivity is validated.",
      "Conflict resolution rather than silent overwrite.",
      "Isolated auto-sync failures with status events for the UI."
    ]
  },
  {
    "slug": "plugin-maui-local-store",
    "name": "Plugin.Maui.LocalStore",
    "title": "Plugin.Maui.LocalStore",
    "subtitle": "Room-style local store — host picks SQLite, NuvexaDB, or another engine",
    "description": "An abstract database layer for .NET MAUI on Android, iOS, Mac Catalyst, and Windows. The host picks StoreBackend; application code always uses the same ILocalStore / IStoreCollection<T> methods.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.LocalStore",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.LocalStore",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Background & sync",
    "tags": [
      ".NET MAUI",
      "SQLite",
      "NuvexaDB",
      "Local store",
      "C#",
      "Mac Catalyst",
      "Windows"
    ],
    "abstract": "Plugin.Maui.LocalStore is a Room-style abstract database layer for MAUI. The host sets StoreBackend (SQLite, NuvexaDB, Realm, LiteDB, DuckDB, SQLCipher, Firebird, LMDB, RocksDB, or LevelDB). Application code stays on InsertAsync / FindByIdAsync / ReplaceAsync / DeleteByIdAsync / FindAsync. 1.1 adds AutoMigrate + Map<T>, ILocalStore.QueryAsync / ExecuteAsync, and source-generated [StoreDao] interfaces. Some engines fall back to JSON files when the native library is missing. It is not JobQueue, OfflineSync, FileVault, or androidx.room.",
    "version": "1.1.1",
    "releaseNotes": [
      "1.1.1. Adds .NET 11 targets alongside .NET 10. .NET 11 Android requires API 24. No API change.",
      "1.1.0. Automatic engine migration (AutoMigrate, MigrateFrom, Map<T>, LocalStore.MigrateAsync). Raw SQL / NQL on ILocalStore.QueryAsync / ExecuteAsync (StoreQueryLanguage). Source-generated [StoreDao] implementations (GetDao<T>, AddMauiLocalStoreDao<T>).",
      "1.0.1. Ten engines behind IStoreCollection<T>, platform table, and JSON fallback when a native library is missing. Sample uses the same OS TFMs as the library.",
      "1.0.0. First stable release. Host-selected SQLite or NuvexaDB, reserved StoreBackend values, StoreFilter / StoreQuery, and INuvexaLocalStore.ExecuteNqlAsync."
    ],
    "capabilities": [
      "Host-selected StoreBackend; the same IStoreCollection<T> CRUD on every engine.",
      "SQLite, NuvexaDB, Realm, LiteDB, and SQLCipher run on Android, iOS, Windows, and Mac Catalyst.",
      "DuckDB, Firebird, RocksDB, LevelDB, and LMDB (Catalyst) use a JSON-file fallback when natives are missing.",
      "StoreFilter (Eq, Ne, Gte, Lt, And, Or) and StoreQuery (sort / skip / limit).",
      "AutoMigrate + Map<T>, or LocalStore.MigrateAsync, to copy collections when the destination is empty.",
      "ILocalStore.QueryAsync / ExecuteAsync when QueryLanguage is Sql or Nql.",
      "Source-generated [StoreDao] / [StoreRaw] via GetDao<T> or AddMauiLocalStoreDao<T>.",
      "UseMauiLocalStore, AddMauiLocalStore, or LocalStore.Open without the host.",
      "No sibling PackageReference to OfflineSync, JobQueue, or FileVault."
    ],
    "guides": {
      "technical": "/packages/plugin-maui-local-store/docs/",
      "integration": "/packages/plugin-maui-local-store/integration/",
      "comparison": "/packages/plugin-maui-local-store/comparison/",
      "technicalSummary": "1.1.1 pack adds .NET 11. 1.1.0 added AutoMigrate, QueryAsync, [StoreDao], the platform table, and JSON fallback.",
      "integrationSummary": "Install 1.1.1, UseMauiLocalStore, POCO + CRUD, filters, migrate, raw query, and generated DAOs.",
      "comparisonSummary": "LocalStore vs a direct engine API, Android Room, OfflineSync, JobQueue, FileVault, and NuvexaDB."
    }
  },
  {
    "slug": "plugin-maui-push-router",
    "name": "Plugin.Maui.PushRouter",
    "title": "Plugin.Maui.PushRouter",
    "subtitle": "Route FCM / APNs payloads to handlers and Shell screens",
    "description": "Parses FCM and APNs payloads and routes them to handlers or Shell pages, including cold-start taps and duplicate-message dedupe.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.PushRouter",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.PushRouter",
    "language": "C#",
    "category": "maui-plugin",
    "group": "App services",
    "tags": [
      ".NET MAUI",
      "Push",
      "FCM",
      "APNs"
    ],
    "abstract": "Plugin.Maui.PushRouter does not replace Firebase or APNs registration. It takes the payload your app already received and routes it: parse FCM data / Android extras / APNs userInfo, dispatch by route or type, invoke a handler or open a Shell page, queue cold-start taps until Shell is ready, and dedupe the same message_id.",
    "version": "1.0.8",
    "releaseNotes": [
      "1.0.8. Adds .NET 11 targets. Current nuget.org pack.",
      "Navigation uses registered Map keys or DefaultRoute only. Raw payload Shell paths are ignored unless AllowUnmappedPayloadRoutes is true."
    ],
    "capabilities": [
      "FCM and APNs payload parsing.",
      "Handler dispatch or Shell navigation through registered maps.",
      "Cold-start tap handling.",
      "Duplicate delivery suppression.",
      "Fail-closed unmapped payload routes (opt in to restore raw paths)."
    ]
  },
  {
    "slug": "plugin-maui-local-notifications",
    "name": "Plugin.Maui.LocalNotifications",
    "title": "Plugin.Maui.LocalNotifications",
    "subtitle": "Schedule and route local notifications — not FCM",
    "description": "Schedules, cancels, and routes taps for local notifications on Android and iOS. Does not register FCM or APNs tokens.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.LocalNotifications",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.LocalNotifications",
    "language": "C#",
    "category": "maui-plugin",
    "group": "App services",
    "tags": [
      ".NET MAUI",
      "Notifications",
      "Alarm",
      "C#"
    ],
    "abstract": "Plugin.Maui.LocalNotifications schedules and cancels on-device alerts and routes taps — Immediate, At, and Every — on Android and iOS. It is not a push stack. PushRouter owns FCM / APNs payloads the host already received. This plugin does not register remote tokens. Android uses channels plus AlarmManager (inexact by default; Exact needs SCHEDULE_EXACT_ALARM). iOS uses UNUserNotificationCenter.",
    "version": "1.0.3",
    "releaseNotes": [
      "1.0.3. Adds .NET 11 targets. Current nuget.org pack.",
      "1.0.0. First stable release. Immediate / At / Every schedules, pending list, cancel, and tap actions."
    ],
    "capabilities": [
      "Immediate, At, and Every schedules.",
      "GetPendingAsync and CancelAllAsync.",
      "NotificationTapped with action ids.",
      "Does not register FCM or APNs tokens."
    ]
  },
  {
    "slug": "plugin-maui-permission-flow",
    "name": "Plugin.Maui.PermissionFlow",
    "title": "Plugin.Maui.PermissionFlow",
    "subtitle": "Named permission flows with rationale and Settings fallback",
    "description": "Declares named permission flows with in-app rationale, one-at-a-time requests, denial cooldown, and Settings fallback when the OS will not prompt again.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.PermissionFlow",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.PermissionFlow",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Security & identity",
    "tags": [
      ".NET MAUI",
      "Permissions",
      "UX",
      "C#"
    ],
    "abstract": "Plugin.Maui.PermissionFlow replaces scattered Permissions.RequestAsync calls with named flows. The orchestrator shows rationale first, requests permissions one at a time (expanding LocationAlways to when-in-use first), honors denial cooldown, detects Android “Don't ask again” and iOS permanent denials, and offers Settings when the OS will not prompt again.",
    "version": "1.0.6",
    "releaseNotes": [
      "1.0.6. Adds .NET 11 targets. Current nuget.org pack."
    ],
    "capabilities": [
      "In-app rationale before the system dialog.",
      "One-at-a-time permission requests.",
      "Cooldown so users are not re-prompted immediately.",
      "Settings fallback after permanent denial."
    ]
  },
  {
    "slug": "plugin-maui-app-health",
    "name": "Plugin.Maui.AppHealth",
    "title": "Plugin.Maui.AppHealth",
    "subtitle": "App, device, and environment health reports",
    "description": "Collects app, device, and environment health signals so support and observability layers can see why a session failed.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.AppHealth",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.AppHealth",
    "language": "C#",
    "category": "maui-plugin",
    "group": "App services",
    "tags": [
      ".NET MAUI",
      "Health",
      "Diagnostics",
      "C#"
    ],
    "abstract": "Plugin.Maui.AppHealth produces structured health reports for the app, device, and environment. It is the snapshot layer Observability and support tools can attach to a crash, a failed sync, or a customer ticket.",
    "version": "1.0.6",
    "releaseNotes": [
      "1.0.6. Adds .NET 11 targets. Current nuget.org pack."
    ],
    "capabilities": [
      "Point-in-time health snapshots.",
      "Device and environment context for support.",
      "Shared contract for telemetry export."
    ]
  },
  {
    "slug": "plugin-maui-secure-storage-plus",
    "name": "Plugin.Maui.SecureStoragePlus",
    "title": "Plugin.Maui.SecureStoragePlus",
    "subtitle": "AES-256-GCM secure storage with expiry and migration",
    "description": "An extra AES-256-GCM layer over MAUI SecureStorage, with integrity tags, expiry, key listing, typed JSON, and migration from legacy stores.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.SecureStoragePlus",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.SecureStoragePlus",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Security & identity",
    "tags": [
      ".NET MAUI",
      "Security",
      "AES-256-GCM",
      "C#"
    ],
    "abstract": "Plugin.Maui.SecureStoragePlus sits on top of MAUI SecureStorage (Keychain / EncryptedSharedPreferences) and adds an AES-256-GCM envelope, GCM integrity bound to the key name, expiry with automatic purge, migration from SecureStorage or a custom ILegacyStorageSource, key listing, metadata, and typed JSON get/set.",
    "version": "1.0.9",
    "releaseNotes": [
      "1.0.9. Adds .NET 11 targets. Current nuget.org pack."
    ],
    "capabilities": [
      "Encrypted get/set with integrity.",
      "Automatic expiry.",
      "Legacy migration.",
      "Typed JSON helpers and DI registration."
    ]
  },
  {
    "slug": "plugin-maui-secure-session",
    "name": "Plugin.Maui.SecureSession",
    "title": "Plugin.Maui.SecureSession",
    "subtitle": "Access/refresh tokens, 401 retry, biometrics, multi-device",
    "description": "Session ownership for MAUI: login, refresh, expiry, logout, multi-device revoke, and biometric unlock — tokens persist in SecureStoragePlus.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.SecureSession",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.SecureSession",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Security & identity",
    "tags": [
      ".NET MAUI",
      "Auth",
      "Tokens",
      "Biometrics"
    ],
    "abstract": "Plugin.Maui.SecureSession owns the authentication session: login, Bearer attachment, single-flight refresh on 401 or near-expiry, rotating refresh tokens, idle and absolute timeouts, this-device or all-device logout, multi-device list/revoke, and biometric unlock after lock or process death. Persistence is delegated to SecureStoragePlus.",
    "version": "1.0.8",
    "releaseNotes": [
      "1.0.8. Adds .NET 11 targets. Current nuget.org pack.",
      "LoginAsync(TokenBundle) is still host-trusted by default. Set AcceptUnvalidatedTokens = false so only IAuthGateway can create a session."
    ],
    "capabilities": [
      "Login and GetAccessTokenAsync.",
      "Automatic 401 refresh and retry.",
      "Logout this device or every device.",
      "Multi-device session list and revoke.",
      "Face ID / fingerprint unlock.",
      "Optional IAuthGateway-only TokenBundle login."
    ]
  },
  {
    "slug": "plugin-maui-api-resilience",
    "name": "Plugin.Maui.ApiResilience",
    "title": "Plugin.Maui.ApiResilience",
    "subtitle": "HttpClient retry, circuit breaker, offline queue, token refresh",
    "description": "Resilient HttpClient policies for MAUI: retry, circuit breaker, offline queue, and cooperation with token refresh.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.ApiResilience",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.ApiResilience",
    "language": "C#",
    "category": "maui-plugin",
    "group": "HTTP & APIs",
    "tags": [
      ".NET MAUI",
      "HttpClient",
      "Resilience",
      "C#"
    ],
    "abstract": "Plugin.Maui.ApiResilience wraps MAUI HttpClient usage with retry, circuit breaking, an offline queue, and token-refresh cooperation so transient mobile networks do not surface as raw HttpRequestExceptions in the UI.",
    "version": "1.0.11",
    "releaseNotes": [
      "1.0.11. Adds .NET 11 targets alongside .NET 10. .NET 11 Android requires API 24. No API change.",
      "1.0.10. Documented pack artifact matches the shipped package. No API change.",
      "Offline queue file is AES-256-GCM (EncryptQueue = true). PersistRequestBodies = false stores a redacted placeholder instead of POST/PUT bodies."
    ],
    "capabilities": [
      "Retry with sensible mobile defaults.",
      "Circuit breaker for failing hosts.",
      "AES-256-GCM offline request queue.",
      "Optional request-body redaction at rest.",
      "Auth-aware refresh instead of stampeding 401s."
    ]
  },
  {
    "slug": "plugin-maui-httpforge",
    "name": "Plugin.Maui.HttpForge",
    "title": "Plugin.Maui.HttpForge",
    "subtitle": "Source-generated typed REST client — Refit-shaped, MauiEssentials-aligned",
    "description": "A type-safe, source-generated HTTP REST client for .NET MAUI on Android, iOS, Mac Catalyst, and Windows. Declare the API as a C# interface; HttpForge generates the HttpClient implementation at compile time.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.HttpForge",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.HttpForge",
    "language": "C#",
    "category": "maui-plugin",
    "group": "HTTP & APIs",
    "tags": [
      ".NET MAUI",
      "REST",
      "HttpClient",
      "Refit",
      "C#",
      "Mac Catalyst",
      "Windows"
    ],
    "abstract": "Plugin.Maui.HttpForge is the contract layer: declare GET/POST/PUT/DELETE/PATCH/HEAD as a C# interface and the source generator emits the HttpClient implementation — no runtime reflection request builder. 1.1.0 adds the Refit-parity request surface (query objects, collection formats, naming presets, [Timeout]/[Url]/[PathPrefix], optional segments, [QueryName]/[FormObject], IAsyncEnumerable streaming, request compression, and AuthorizationHeaderValueGetter) plus optional Testing, Newtonsoft.Json, and XML packages. It is a MauiEssentials-shaped subset of Refit for Android, iOS, Mac Catalyst, and Windows, not a drop-in Refit replacement. Retry, cache, token refresh, and resumable uploads stay on ApiResilience, ApiCache, SecureSession, and SmartUpload; AddHttpForgeClient returns IHttpClientBuilder so those handlers chain on the same client.",
    "version": "1.1.2",
    "releaseNotes": [
      "1.1.2. Adds .NET 11 targets. Current nuget.org pack. The 1.1 request surface is unchanged.",
      "1.1.0. Refit-parity request surface: query objects, collection formats (Multi / Csv / Ssv / Tsv / Pipes), camel/snake/kebab keys, [Timeout] / [Url] / [PathPrefix], optional {id?} segments, [QueryName], [FormObject], IAsyncEnumerable streaming (JSON Lines / SSE), request-body gzip/brotli, and AuthorizationHeaderValueGetter (attach only; absolute URI).",
      "Optional packages: Plugin.Maui.HttpForge.Testing, Plugin.Maui.HttpForge.NewtonsoftJson, and Plugin.Maui.HttpForge.Xml. Compile-time diagnostics are now HFG001–HFG010. Reflection fallback stays out of scope."
    ],
    "capabilities": [
      "Interface + [Get] / [Post] / [Put] / [Delete] / [Patch] / [Head] compiled to HttpClient calls.",
      "Path parameters, [AliasAs], [Query], query objects, collection formats, camel/snake/kebab keys, [QueryName], [Body], [Header] / [Headers], CancellationToken.",
      "[Timeout], [Url], [PathPrefix], and optional route segments ({id?}).",
      "Multipart uploads with StreamPart, ByteArrayPart, FileInfoPart, and [FormObject].",
      "IAsyncEnumerable<T> streaming (JSON Lines or SSE) and request-body gzip/brotli.",
      "AuthorizationHeaderValueGetter attaches a token; 401 refresh stays on SecureSession or ApiResilience.",
      "Task<IApiResponse<T>> for non-throwing 4xx/5xx; ApiException vs ApiRequestException.",
      "System.Text.Json by default; optional JsonSerializerContext for AOT; Newtonsoft.Json and XML as optional packages.",
      "UseHttpForge(), AddHttpForgeClient<T>(), or RestService.For<T>() without the host.",
      "Compose ApiResilience, ApiCache, SecureSession, and SmartUpload on IHttpClientBuilder.",
      "Plugin.Maui.HttpForge.Testing stubs. Compile-time diagnostics HFG001–HFG010. Generated-only — no reflection fallback."
    ],
    "guides": {
      "technical": "/packages/plugin-maui-httpforge/docs/",
      "integration": "/packages/plugin-maui-httpforge/integration/",
      "comparison": "/packages/plugin-maui-httpforge/comparison/",
      "technicalSummary": "1.1.2 pack adds .NET 11. The 1.1.0 contract, query objects, streaming, compression, optional packages, and analyzers are unchanged.",
      "integrationSummary": "Install 1.1.1, UseHttpForge, AddHttpForgeClient, and recipes for ApiResilience, ApiCache, SecureSession, and SmartUpload.",
      "comparisonSummary": "HttpForge 1.1.2 vs Refit 15, hand-written HttpClient, ApiResilience, ApiCache, SecureSession, and SmartUpload."
    }
  },
  {
    "slug": "plugin-maui-tls-pin",
    "name": "Plugin.Maui.TlsPin",
    "title": "Plugin.Maui.TlsPin",
    "subtitle": "HttpClient SPKI / public-key pin — fail-closed",
    "description": "Pins HttpClient TLS to SPKI / public-key hashes for .NET MAUI on Android, iOS, Mac Catalyst, and Windows. Empty or mismatched pins reject the request unless report-only staging is on.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.TlsPin",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.TlsPin",
    "language": "C#",
    "category": "maui-plugin",
    "group": "HTTP & APIs",
    "tags": [
      ".NET MAUI",
      "TLS",
      "SPKI",
      "HTTPS",
      "C#",
      "Mac Catalyst",
      "Windows"
    ],
    "abstract": "Plugin.Maui.TlsPin is the certificate-pin layer for MAUI HttpClient. UseTlsPin() is a no-op registrar; IHttpClientBuilder.AddTlsPin(...) attaches pins per named client. Empty pin sets throw on registration. A mismatch fails the request unless ReportOnly is true — report-only still raises OnPinFailure. Ship at least one backup pin. RequireHttps defaults true. Retry, typed REST, and token refresh stay on ApiResilience, HttpForge, and SecureSession.",
    "version": "1.0.3",
    "releaseNotes": [
      "1.0.3. Adds .NET 11 targets. Current nuget.org pack.",
      "1.0.0. First stable release. AddTlsPin, fail-closed empty pins, optional ReportOnly staging."
    ],
    "capabilities": [
      "IHttpClientBuilder.AddTlsPin with host → SPKI SHA-256 sets.",
      "Fail-closed empty or mismatched pins.",
      "Report-only staging that still calls OnPinFailure.",
      "HTTPS required by default. Android, iOS, Mac Catalyst, and Windows."
    ]
  },
  {
    "slug": "plugin-maui-file-vault",
    "name": "Plugin.Maui.FileVault",
    "title": "Plugin.Maui.FileVault",
    "subtitle": "Encrypted local files with key protection and lifecycle",
    "description": "Encrypted on-device file storage with key protection and lifecycle controls — the vault target for MediaPipeline and sensitive documents.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.FileVault",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.FileVault",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Security & identity",
    "tags": [
      ".NET MAUI",
      "Encryption",
      "Files",
      "C#"
    ],
    "abstract": "Plugin.Maui.FileVault stores files encrypted at rest on the device, with key protection and lifecycle controls. MediaPipeline can hand processed images to IMediaVault instead of writing plaintext JPEGs into app storage.",
    "version": "1.0.9",
    "releaseNotes": [
      "1.0.9. Adds .NET 11 targets alongside .NET 10. .NET 11 Android requires API 24. No API change.",
      "Background lock always clears the in-memory master key. Prefer GetStatisticsAsync. RootDirectory stays inside the host-chosen folder. OnProtectionFailed reports platform protection failures."
    ],
    "capabilities": [
      "Encrypted local file storage.",
      "Key protection aligned with device security.",
      "Lifecycle APIs for sensitive artifacts.",
      "Background lock always wipes the in-memory key.",
      "Async vault statistics and confined RootDirectory overrides."
    ]
  },
  {
    "slug": "plugin-maui-media-pipeline",
    "name": "Plugin.Maui.MediaPipeline",
    "title": "Plugin.Maui.MediaPipeline",
    "subtitle": "Camera-to-upload image pipeline",
    "description": "A fluent pipeline: camera or gallery → resize, compress, strip EXIF, correct orientation, watermark, blur/redact, encrypt → FileVault or SmartUpload.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.MediaPipeline",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.MediaPipeline",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Device & UX",
    "tags": [
      ".NET MAUI",
      "Media",
      "Privacy",
      "C#"
    ],
    "abstract": "Plugin.Maui.MediaPipeline is a fluent media processing chain for MAUI. Capture from camera or gallery, then resize, compress, strip EXIF/GPS, bake orientation, watermark, blur or redact regions, encrypt with AES-256-GCM, and hand off to FileVault or SmartUpload. It is built for field photos that leave the device.",
    "version": "1.0.8",
    "releaseNotes": [
      "1.0.8. Adds .NET 11 targets alongside .NET 10. .NET 11 Android requires API 24. No API change.",
      "1.0.7. Documented pack artifact matches the shipped package. No API change."
    ],
    "capabilities": [
      "Camera and gallery capture.",
      "Longest-side or box resize; JPEG quality and MaxBytes.",
      "EXIF/GPS strip and orientation bake-in.",
      "Text/image watermark and region blur or solid redact.",
      "AES-256-GCM envelope with decrypt helper."
    ]
  },
  {
    "slug": "plugin-maui-video-pipeline",
    "name": "Plugin.Maui.VideoPipeline",
    "title": "Plugin.Maui.VideoPipeline",
    "subtitle": "Camera/gallery video — limits, thumbnail, encrypt",
    "description": "Camera or gallery video → duration, resolution, and size limits, thumbnail, OS transcode when over budget, AES-256-GCM encrypt. No FFmpeg.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.VideoPipeline",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.VideoPipeline",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Device & UX",
    "tags": [
      ".NET MAUI",
      "Video",
      "Camera",
      "C#",
      "Mac Catalyst",
      "Windows"
    ],
    "abstract": "Plugin.Maui.VideoPipeline is the video counterpart to MediaPipeline. Pick from camera or gallery, then apply MaxDuration, MaxResolution, and MaxBytes. Over-budget clips try an OS transcode (Android MediaCodec, iOS AVAssetExportSession). If the device cannot encode, the result is CannotTranscode. No FFmpeg. Encrypt(key) writes an AES-256-GCM .vault file. Handoff through UploadWith or StoreIn. Android, iOS, Mac Catalyst, and Windows.",
    "version": "1.1.1",
    "releaseNotes": [
      "1.1.1. Adds .NET 11 targets alongside .NET 10. .NET 11 Android requires API 24. No API change.",
      "1.1.0. Thumbnail + OS transcode when over budget. Android transcode honors cancel and times out. No FFmpeg; CannotTranscode if the device cannot encode.",
      "1.0.3. NuGet description and README / CHANGELOG / AGENTS / llms.txt aligned with the current API.",
      "1.0.2. nuget.org pack.",
      "1.0.1. nuget.org pack.",
      "1.0.0. First stable release. FromCamera / FromGallery, limits, thumbnail, Encrypt, no FFmpeg."
    ],
    "capabilities": [
      "FromCamera, FromGallery, and FileVideoSource.",
      "MaxDuration, MaxResolution, and MaxBytes gates with OS transcode.",
      "JPEG thumbnail when the platform can decode a frame.",
      "AES-256-GCM Encrypt(key) to a .vault file.",
      "UploadWith / StoreIn handoff. Images stay on MediaPipeline."
    ]
  },
  {
    "slug": "plugin-maui-voip-core",
    "name": "Plugin.Maui.VoipCore",
    "title": "Plugin.Maui.VoipCore",
    "subtitle": "SIP/VoIP session model with pluggable signaling",
    "description": "A SIP/VoIP session model for MAUI with a pluggable signaling stack — the shared core for call state, not a single vendor SDK wrapper.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.VoipCore",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.VoipCore",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Voice",
    "tags": [
      ".NET MAUI",
      "VoIP",
      "SIP",
      "C#"
    ],
    "abstract": "Plugin.Maui.VoipCore models SIP/VoIP sessions for MAUI and keeps signaling pluggable. Call state, hold, mute, and session lifetime live in one core so apps are not locked to a single CPaaS SDK at the architecture layer.",
    "version": "1.0.10",
    "releaseNotes": [
      "1.0.10. Adds .NET 11 targets. Current nuget.org pack. No API change.",
      "1.0.8. Documented pack artifact matches the shipped package. No API change."
    ],
    "capabilities": [
      "VoIP session lifecycle.",
      "Pluggable signaling.",
      "A core that UI and notification layers can observe."
    ]
  },
  {
    "slug": "plugin-maui-feature-flags",
    "name": "Plugin.Maui.FeatureFlags",
    "title": "Plugin.Maui.FeatureFlags",
    "subtitle": "Mobile-first feature flags with MAUI targeting",
    "description": "Feature flags for MAUI with mobile targeting and remote config, so rollouts and experiments are not hardcoded builds.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.FeatureFlags",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.FeatureFlags",
    "language": "C#",
    "category": "maui-plugin",
    "group": "App services",
    "tags": [
      ".NET MAUI",
      "Feature Flags",
      "Remote Config",
      "C#"
    ],
    "abstract": "Plugin.Maui.FeatureFlags brings mobile-first feature flags and remote configuration to MAUI. Flags can target platform, version, and audience so a kill-switch or gradual rollout does not require a store resubmission for every experiment.",
    "version": "1.0.10",
    "releaseNotes": [
      "1.0.10. Adds .NET 11 targets alongside .NET 10. .NET 11 Android requires API 24. No API change.",
      "1.0.9. Documented pack artifact matches the shipped package. No API change.",
      "RemoteUri must be https (RequireHttps = true). Optional SignatureKey verifies X-FeatureFlags-Signature as HMAC-SHA256 hex over the response body."
    ],
    "capabilities": [
      "Boolean and configured feature flags.",
      "Remote updates without a full store release.",
      "MAUI-oriented targeting.",
      "HTTPS remote config by default; optional HMAC response signature."
    ]
  },
  {
    "slug": "plugin-maui-deep-links",
    "name": "Plugin.Maui.DeepLinks",
    "title": "Plugin.Maui.DeepLinks",
    "subtitle": "App Links, Universal Links, custom schemes, auth-restore",
    "description": "Handles Android App Links, iOS Universal Links, custom URL schemes, and auth-restore flows in one MAUI plugin.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.DeepLinks",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.DeepLinks",
    "language": "C#",
    "category": "maui-plugin",
    "group": "App services",
    "tags": [
      ".NET MAUI",
      "Deep Links",
      "App Links",
      "C#"
    ],
    "abstract": "Plugin.Maui.DeepLinks unifies Android App Links, iOS Universal Links, custom schemes, and auth-restore so a single registration owns inbound URLs — including the return trip from a browser or identity provider.",
    "version": "1.0.7",
    "releaseNotes": [
      "1.0.7. Adds .NET 11 targets alongside .NET 10. .NET 11 Android requires API 24. No API change.",
      "Empty Hosts / CustomSchemes reject incoming links unless PermissiveMode is true. http:// is rejected unless AllowInsecureHttp is true."
    ],
    "capabilities": [
      "HTTPS app/universal links.",
      "Custom URL schemes.",
      "Post-auth restore into the originating screen.",
      "Fail-closed host and scheme allowlists."
    ]
  },
  {
    "slug": "plugin-maui-performance",
    "name": "Plugin.Maui.Performance",
    "title": "Plugin.Maui.Performance",
    "subtitle": "On-device profiler plus maui profile / maui-perf wrapper",
    "description": "A lightweight MAUI profiler that times startup, page loads, API calls, image loading, SQLite, and memory, and wraps maui profile so a startup .nettrace can stop on first frame or a named scenario.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.Performance",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.Performance",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Observability",
    "tags": [
      ".NET MAUI",
      "Performance",
      "Profiling",
      "maui profile",
      "C#"
    ],
    "abstract": "Plugin.Maui.Performance is a lightweight on-device profiler for MAUI on Android and iOS. It measures app startup, page timing, API latency, image loading, database operations, UI rendering, and memory so teams can see a scoreboard like 'App Startup 1.82 sec' without attaching a full IDE profiler in the field. 1.0.7 adds MauiProfile — an in-app wrapper for maui profile / Microsoft.Maui.ProfilingHelper — and the maui-perf dotnet tool (Plugin.Maui.Performance.Cli) so a startup .nettrace can stop on first frame or a named scenario. 1.0.8 adds the same 4-hour nuget.org update check as maui-dev and nuvyn. It is not a leak detector — use LeakAnalyser for WeakReference liveness after a page is popped.",
    "version": "1.0.9",
    "releaseNotes": [
      "1.0.9. Adds .NET 11 targets alongside .NET 10. .NET 11 Android requires API 24. No API change.",
      "1.0.8. maui-perf asks every 4 hours on an interactive terminal whether to update from nuget.org. Skip with --no-update-check or NUVYNTRA_NO_UPDATE_CHECK=1. Cache shared with maui-dev and nuvyn.",
      "1.0.7. MauiProfile wraps maui profile / MauiProfilingHelper with first-frame, first-page, or named-scenario stop, marks, and command helpers.",
      "Plugin.Maui.Performance.Cli ships maui-perf at the same 1.0.8 version (android / ios aliases, 30s durations, official StartupComplete stopping events)."
    ],
    "capabilities": [
      "Startup, page, navigation, API, image, render, and memory scoreboard.",
      "Named traces: Trace, TraceApi, TraceDatabase, Measure, and FormatReport.",
      "MauiProfile stops maui profile startup on first frame or a named scenario.",
      "maui-perf (Plugin.Maui.Performance.Cli) wraps maui profile with shorter commands and the same 4-hour nuget.org update check as maui-dev.",
      "Android and iOS. maui profile / maui-perf: Android device and iOS simulator only."
    ],
    "guides": {
      "technical": "/packages/plugin-maui-performance/docs/",
      "integration": "/packages/plugin-maui-performance/integration/",
      "comparison": "/packages/plugin-maui-performance/comparison/",
      "technicalSummary": "Automatic hooks, named traces, MauiProfile stop modes, the report, and Android / iOS limits.",
      "integrationSummary": "Install 1.0.8, UseMauiPerformance, HTTP handler, MauiProfile, and maui-perf startup / screen.",
      "comparisonSummary": "Versus APM, EventCounters, raw maui profile, Diagnostics, LeakAnalyser, and Observability."
    }
  },
  {
    "slug": "plugin-maui-diagnostics",
    "name": "Plugin.Maui.Diagnostics",
    "title": "Plugin.Maui.Diagnostics",
    "subtitle": "Crash, ANR, unhandled exceptions, and breadcrumbs",
    "description": "Captures crashes, ANRs, unhandled exceptions, and pre-crash breadcrumbs so mobile failures are diagnosable after the fact.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.Diagnostics",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.Diagnostics",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Observability",
    "tags": [
      ".NET MAUI",
      "Crash",
      "ANR",
      "C#"
    ],
    "abstract": "Plugin.Maui.Diagnostics captures crashes, ANRs, unhandled exceptions, and breadcrumbs written just before failure. It is the crash pipeline Observability can export, complementary to AppHealth snapshots. Visual-tree leaks after navigation belong in LeakAnalyser — forward OnLeaked into breadcrumbs if you already use this plugin.",
    "version": "1.0.7",
    "releaseNotes": [
      "1.0.7. Adds .NET 11 targets alongside .NET 10. .NET 11 Android requires API 24. No API change.",
      "1.0.6. Documented pack artifact matches the shipped package. No API change."
    ],
    "capabilities": [
      "Crash and ANR capture.",
      "Unhandled exception logging.",
      "Breadcrumbs for reproduction."
    ]
  },
  {
    "slug": "plugin-maui-leak-analyser",
    "name": "Plugin.Maui.LeakAnalyser",
    "title": "Plugin.Maui.LeakAnalyser",
    "subtitle": "Detect visual-tree leaks and tear down finished views",
    "description": "A liveness test for .NET MAUI pages and views: WeakReference plus forced GC after navigation, with optional handler disconnect or compartmentalize. Not a profiler — it reports that something is still alive, not why.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.LeakAnalyser",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.LeakAnalyser",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Observability",
    "tags": [
      ".NET MAUI",
      "Memory",
      "Leak detection",
      "GC",
      "C#",
      "Mac Catalyst",
      "Windows"
    ],
    "abstract": "Plugin.Maui.LeakAnalyser watches MAUI visual-tree objects after they look finished — typically a page popped from NavigationPage — then forces GC and reports anything still rooted. Detection stays in Debug. Teardown can stay in Release: DisconnectHandlers walks children and calls DisconnectHandler(), while Compartmentalize also clears BindingContext, Content, and other managed references. It will not give you a retain path. Use Instruments, dotMemory, or Visual Studio diagnostics for that. Inspired by AdamE.MemoryToolkit.Maui; the API is UseLeakAnalyser, LeakMonitor, TearDown, and LeakGraph — not a drop-in fork.",
    "version": "1.0.2",
    "prerelease": false,
    "releaseNotes": [
      "1.0.2. Adds .NET 11 targets alongside .NET 10. .NET 11 Android requires API 24. No API change.",
      "1.0.1. No API change."
    ],
    "capabilities": [
      "WeakReference + forced GC liveness test after a view looks finished.",
      "LeakMonitor.Cascade snapshots the tree; OnLeaked / OnCollected callbacks and ILogger.",
      "TearDown.DisconnectHandlers — safe child walk that honors HandlerDisconnectPolicy.Manual and Suppress.",
      "TearDown.Compartmentalize — clears BindingContext, Content, items sources, gestures, then disconnects.",
      "Best-effort 'done with' lifecycle: popped pages, detached templates, skipped Shell/Tab/cached hosts.",
      "Android, iOS, Mac Catalyst, and Windows. Detection is Debug-only; teardown may stay in Release."
    ],
    "guides": {
      "technical": "/packages/plugin-maui-leak-analyser/docs/",
      "integration": "/packages/plugin-maui-leak-analyser/integration/",
      "comparison": "/packages/plugin-maui-leak-analyser/comparison/",
      "technicalSummary": "Strategies, lifecycle inference, what Compartmentalize clears, Suppress, ControlTemplates, and platforms.",
      "integrationSummary": "Debug detect-only, detect plus disconnect, Release teardown, options, and Diagnostics / Observability callbacks.",
      "comparisonSummary": "Versus AdamE.MemoryToolkit.Maui, a profiler, Diagnostics, Performance, and MVVMExpress LeakProbe."
    }
  },
  {
    "slug": "plugin-maui-observability",
    "name": "Plugin.Maui.Observability",
    "title": "Plugin.Maui.Observability",
    "subtitle": "Umbrella telemetry over the NugetWorld plugins",
    "description": "One registration fans health, network, API, upload, sync, background, device, and crash events into a single export path.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.Observability",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.Observability",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Observability",
    "tags": [
      ".NET MAUI",
      "Telemetry",
      "Observability",
      "C#"
    ],
    "abstract": "Plugin.Maui.Observability is the umbrella telemetry layer for the NugetWorld MAUI plugins. UseMauiObservability() registers the pipeline and the seven plugins underneath it, then fans AppHealth, NetworkMonitor, ApiResilience, SmartUpload, OfflineSync, BackgroundTasks, DeviceSession, and crash events into one export path — any backend. LeakAnalyser stays standalone; forward OnLeaked into Diagnostics if you want those breadcrumbs on the same export path.",
    "version": "1.0.8",
    "releaseNotes": [
      "1.0.8. Adds .NET 11 targets alongside .NET 10. .NET 11 Android requires API 24. No API change.",
      "Hub clones use sibling ProjectReferences (UseMonorepoRefs=true). A standalone clone uses pinned PackageReferences. Set UseMonorepoRefs=false to force NuGet packages in the hub."
    ],
    "capabilities": [
      "One-call suite wiring.",
      "Correlated events via DeviceSession.",
      "Backend-agnostic export.",
      "Standalone builds use pinned sibling NuGet packages."
    ]
  },
  {
    "slug": "plugin-maui-app-update",
    "name": "Plugin.Maui.AppUpdate",
    "title": "Plugin.Maui.AppUpdate",
    "subtitle": "Play In-App Updates, App Store checks, mandatory prompts",
    "description": "Google Play In-App Updates, App Store version checks, mandatory or recommended prompts, and maintenance-mode messaging.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.AppUpdate",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.AppUpdate",
    "language": "C#",
    "category": "maui-plugin",
    "group": "App services",
    "tags": [
      ".NET MAUI",
      "Updates",
      "Play Store",
      "C#"
    ],
    "abstract": "Plugin.Maui.AppUpdate handles store-aware update UX: Google Play In-App Updates, App Store version checks, mandatory versus recommended prompts, and maintenance messaging so a broken API can be fenced without waiting for every user to notice.",
    "version": "1.0.8",
    "releaseNotes": [
      "1.0.8. Adds .NET 11 targets. Current nuget.org pack.",
      "Adds a Visual Studio solution. No API change."
    ],
    "capabilities": [
      "In-app update flow on Play.",
      "Store version checks on iOS.",
      "Mandatory upgrade and maintenance messaging."
    ]
  },
  {
    "slug": "plugin-maui-app-review",
    "name": "Plugin.Maui.AppReview",
    "title": "Plugin.Maui.AppReview",
    "subtitle": "iOS SKStoreReviewController; Android Play Core ReviewManager",
    "description": "iOS in-app review (SKStoreReviewController) plus open the store listing. Android Play Core ReviewManager on Play-installed builds. Not an in-app binary update.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.AppReview",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.AppReview",
    "language": "C#",
    "category": "maui-plugin",
    "group": "App services",
    "tags": [
      ".NET MAUI",
      "Review",
      "Play Store",
      "C#"
    ],
    "abstract": "Plugin.Maui.AppReview owns review eligibility and the store listing — not binary updates. AppUpdate ships Play In-App Updates and App Store version checks. This plugin counts launches and days, honors a cooldown, then calls RequestAsync. Android uses Play Core ReviewManager on Play-installed builds; sideload / emulator returns Unavailable and the host can OpenStoreListingAsync. iOS uses SKStoreReviewController when eligible and iOSAppStoreId for the listing fallback. Shown means the OS was asked, not that the user rated.",
    "version": "1.1.1",
    "releaseNotes": [
      "1.1.1. Adds .NET 11 targets. net10 Android still uses Play ReviewManager. net11 Android opens the Play store listing because Play Review bindings stop at net10.",
      "1.1.0. Android RequestAsync uses Play Core ReviewManager. Unavailable on sideload / missing Play.",
      "1.0.3. NuGet description and README / CHANGELOG / AGENTS / llms.txt aligned: iOS review UI, Android listing-only.",
      "1.0.2. nuget.org pack.",
      "1.0.1. nuget.org pack.",
      "1.0.0. First stable release. Eligibility counters, RequestAsync, OpenStoreListingAsync, ResetCounters."
    ],
    "capabilities": [
      "Launch, day, and cooldown eligibility in Preferences.",
      "RequestAsync — iOS SKStoreReviewController; Android ReviewManager on Play-installed builds.",
      "OpenStoreListingAsync and ResetCounters.",
      "Not a binary update path — use AppUpdate for that."
    ]
  },
  {
    "slug": "plugin-maui-network-diagnostics",
    "name": "Plugin.Maui.NetworkDiagnostics",
    "title": "Plugin.Maui.NetworkDiagnostics",
    "subtitle": "Layered check: internet, DNS, TLS, then the API",
    "description": "On-demand connectivity diagnostics for MAUI. NetworkMonitor watches the path; this plugin runs a layered probe so support can see where production connectivity broke.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.NetworkDiagnostics",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.NetworkDiagnostics",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Location & network",
    "tags": [
      ".NET MAUI",
      "Diagnostics",
      "DNS",
      "TLS",
      "C#"
    ],
    "abstract": "Plugin.Maui.NetworkDiagnostics is an on-demand layered connectivity check for MAUI on Android and iOS. It is not a network monitor. NetworkMonitor watches the path (captive portal, Wi-Fi versus cellular). This plugin runs internet, DNS, gateway, TCP, TLS, HTTPS, API, and latency probes so a support screen can say 'internet is fine, the API is unreachable' instead of 'no connection'.",
    "version": "1.0.5",
    "releaseNotes": [
      "1.0.5. Adds .NET 11 targets alongside .NET 10. .NET 11 Android requires API 24. No API change.",
      "1.0.4. Documented pack artifact matches the shipped package. No API change."
    ],
    "capabilities": [
      "One-shot layered connectivity report.",
      "Configurable API health endpoint and timeout.",
      "Per-hop success, failure, and latency.",
      "A human-readable summary for support and in-app alerts."
    ]
  },
  {
    "slug": "plugin-maui-retry-queue",
    "name": "Plugin.Maui.RetryQueue",
    "title": "Plugin.Maui.RetryQueue",
    "subtitle": "Retry the call that already failed",
    "description": "A failed-operation retry queue for MAUI — telemetry, orders, forms, and payments that must keep trying after a 503, timeout, or process death. Not JobQueue.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.RetryQueue",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.RetryQueue",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Background & sync",
    "tags": [
      ".NET MAUI",
      "Retry",
      "Queue",
      "C#"
    ],
    "abstract": "Plugin.Maui.RetryQueue retries an operation that already failed — or might fail — so telemetry, analytics, orders, forms, payments, and sync calls are not lost after a 503, a timeout, or process death. It is not JobQueue. JobQueue is a typed work queue for jobs you plan to run. RetryQueue is a name plus a lambda (or registered handler) with a longer default backoff: 30 seconds, 2 minutes, 10 minutes.",
    "version": "1.0.6",
    "releaseNotes": [
      "1.0.6. Adds .NET 11 targets alongside .NET 10. .NET 11 Android requires API 24. No API change.",
      "1.0.5. Documented pack artifact matches the shipped package. No API change."
    ],
    "capabilities": [
      "Named failed-operation enqueue with a lambda or registered handler.",
      "Backoff suited to telemetry, orders, and payments.",
      "Survives process death.",
      "Typed payload handlers (for example OrderDraft)."
    ]
  },
  {
    "slug": "plugin-maui-api-cache",
    "name": "Plugin.Maui.ApiCache",
    "title": "Plugin.Maui.ApiCache",
    "subtitle": "HTTP GET cache with CacheFirst and SWR",
    "description": "Lightweight HTTP/API response cache for MAUI. ApiResilience retries; this package remembers GET responses so screens stay fast offline and on flaky networks.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.ApiCache",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.ApiCache",
    "language": "C#",
    "category": "maui-plugin",
    "group": "HTTP & APIs",
    "tags": [
      ".NET MAUI",
      "Cache",
      "HTTP",
      "C#"
    ],
    "abstract": "Plugin.Maui.ApiCache is a lightweight HTTP GET response cache for MAUI on Android and iOS. Resilience is not caching. ApiResilience retries and queues requests. This package remembers GET responses so list and detail screens stay fast offline and on flaky networks, with CacheFirst, NetworkFirst, StaleWhileRevalidate, NetworkOnly, and CacheOnly policies. UseApiCache and AddApiCache resolve when HttpClient is also registered.",
    "version": "1.0.6",
    "releaseNotes": [
      "1.0.6. Adds .NET 11 targets alongside .NET 10. .NET 11 Android requires API 24. No API change.",
      "1.0.5. UseApiCache / AddApiCache resolve when HttpClient is also registered (constructor ambiguity fixed)."
    ],
    "capabilities": [
      "GET response cache with typed deserialization.",
      "CacheFirst with stale fallback on network failure.",
      "Stale-while-revalidate for instant screens plus a background refresh.",
      "CacheOnly for forced offline reads.",
      "DI registration that coexists with a host HttpClient."
    ]
  },
  {
    "slug": "plugin-maui-bluetooth-manager",
    "name": "Plugin.Maui.BluetoothManager",
    "title": "Plugin.Maui.BluetoothManager",
    "subtitle": "BLE connection lifecycle for printers, POS, and IoT",
    "description": "A high-level BLE device connection manager for MAUI — permissions, scan, connect, retry, RSSI, notify, and reconnect. Not another low-level GATT library.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.BluetoothManager",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.BluetoothManager",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Device & UX",
    "tags": [
      ".NET MAUI",
      "BLE",
      "IoT",
      "C#"
    ],
    "abstract": "Plugin.Maui.BluetoothManager is a high-level BLE connection manager for MAUI on Android and iOS. It is not another low-level GATT wrapper. The plugin owns connection lifecycle — permissions, adapter state, scan filters, connect timeout, retry, RSSI, notify, unexpected disconnect, and automatic reconnect — for printers, POS, medical devices, IoT sensors, vehicle diagnostics, attendance devices, and industrial equipment.",
    "version": "1.0.4",
    "releaseNotes": [
      "1.0.4. Adds .NET 11 targets. Current nuget.org pack."
    ],
    "capabilities": [
      "Scan, connect, read, write, and notify against a real peripheral.",
      "Automatic reconnect with a configurable attempt cap.",
      "Permission and adapter-state handling in the lifecycle, not the page.",
      "Filters for printers and named devices."
    ]
  },
  {
    "slug": "plugin-maui-bluetooth-serial",
    "name": "Plugin.Maui.BluetoothSerial",
    "title": "Plugin.Maui.BluetoothSerial",
    "subtitle": "Classic Bluetooth SPP / RFCOMM serial",
    "description": "Classic Bluetooth serial sessions for MAUI — scan, connect, read, write. Android SPP is first-class; iOS is MFi / External Accessory only. Not a BLE GATT library.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.BluetoothSerial",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.BluetoothSerial",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Device & UX",
    "tags": [
      ".NET MAUI",
      "Bluetooth",
      "SPP",
      "C#"
    ],
    "abstract": "Plugin.Maui.BluetoothSerial is classic Bluetooth serial for MAUI — SPP / RFCOMM, not BLE. BluetoothManager owns GATT connection lifecycle. This plugin scans bonded SPP devices on Android, opens a session, and reads/writes bytes. iOS has no public RFCOMM; MFi External Accessory is required or the API returns NotSupported. net10.0 and net11.0 ship a loopback session for tests.",
    "version": "1.0.3",
    "releaseNotes": [
      "1.0.3. Adds .NET 11 targets. Current nuget.org pack.",
      "1.0.0. First stable release. Scan, ConnectAsync, WriteAsync / ReadAsync, ConnectionStateChanged."
    ],
    "capabilities": [
      "Scan bonded SPP on Android; MFi on iOS; loopback on net10.0 and net11.0.",
      "ConnectAsync, WriteAsync, ReadAsync, DisconnectAsync.",
      "ConnectionStateChanged for session lifecycle.",
      "Not BLE GATT — use BluetoothManager for peripherals."
    ]
  },
  {
    "slug": "plugin-maui-share-plus",
    "name": "Plugin.Maui.SharePlus",
    "title": "Plugin.Maui.SharePlus",
    "subtitle": "Share to WhatsApp, Email, AirDrop — FileProvider-safe",
    "description": "Share for MAUI that goes beyond the generic sheet: title, subject, MIME, preview, target app, and temporary-file handling for WhatsApp, Email, Messages, Files, Nearby Share, and AirDrop.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.SharePlus",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.SharePlus",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Device & UX",
    "tags": [
      ".NET MAUI",
      "Share",
      "WhatsApp",
      "C#"
    ],
    "abstract": "Plugin.Maui.SharePlus is a production share API for MAUI on Android and iOS. MAUI Share is a generic sheet, and file-share customization plus FileProvider setup still have open framework issues. SharePlus adds Title, Subject, MimeType, Preview, TargetApp, and TemporaryFileHandling, plus first-class targets for WhatsApp, Email, Messages, Files, Nearby Share, and AirDrop.",
    "version": "1.0.5",
    "releaseNotes": [
      "1.0.5. Adds .NET 11 targets alongside .NET 10. .NET 11 Android requires API 24. No API change.",
      "1.0.4. Documented pack artifact matches the shipped package. No API change."
    ],
    "capabilities": [
      "Text, single-file, and multi-file share.",
      "First-class WhatsApp and Email targets.",
      "Title, subject, MIME, and preview metadata.",
      "Temporary-file handling for cache-safe shares."
    ]
  },
  {
    "slug": "plugin-maui-clipboard-plus",
    "name": "Plugin.Maui.ClipboardPlus",
    "title": "Plugin.Maui.ClipboardPlus",
    "subtitle": "Sensitive clips, expiry, and content-changed events",
    "description": "Clipboard for MAUI that is more useful than MAUI Clipboard: sensitive text, automatic expiry, presence flags, and ContentChanged — including keeping secrets off Universal Clipboard on iOS.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.ClipboardPlus",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.ClipboardPlus",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Device & UX",
    "tags": [
      ".NET MAUI",
      "Clipboard",
      "Security",
      "C#"
    ],
    "abstract": "Plugin.Maui.ClipboardPlus is a clipboard API for MAUI on Android and iOS that is significantly more useful than MAUI Clipboard. It supports ordinary text plus sensitive clips that are marked sensitive on the OS where that exists, stay off Universal Clipboard on iOS, and are cleared automatically when they expire. Apps also get HasText / HasImage / HasUri and a ContentChanged event with Self, External, or Cleared source.",
    "version": "1.0.5",
    "releaseNotes": [
      "1.0.5. Adds .NET 11 targets alongside .NET 10. .NET 11 Android requires API 24. No API change.",
      "1.0.4. Documented pack artifact matches the shipped package. No API change."
    ],
    "capabilities": [
      "Ordinary and sensitive text copy.",
      "Automatic expiry of secrets.",
      "Clear sensitive clips when the app backgrounds.",
      "Presence flags and change events for text, URI, image, and files."
    ]
  },
  {
    "slug": "plugin-maui-device-info-plus",
    "name": "Plugin.Maui.DeviceInfoPlus",
    "title": "Plugin.Maui.DeviceInfoPlus",
    "subtitle": "Fingerprint plus NFC, camera, biometric, GPS, flash",
    "description": "Application and device fingerprint plus hardware capabilities for MAUI — screen, RAM, NFC, Bluetooth, camera, biometric, GPS, and flash — for telemetry, support tickets, and feature targeting.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.DeviceInfoPlus",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.DeviceInfoPlus",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Device & UX",
    "tags": [
      ".NET MAUI",
      "Device Info",
      "Fingerprint",
      "C#"
    ],
    "abstract": "Plugin.Maui.DeviceInfoPlus is an application and device fingerprint plus hardware-capability snapshot for MAUI on Android and iOS. It is not a wrapper for MAUI DeviceInfo. One GetAsync() returns manufacturer, model, OS, screen, density, architecture, RAM, battery, tablet, and probes for NFC, Bluetooth, camera, biometric, GPS, and flash — the fields telemetry, diagnostics, feature targeting, and support tickets actually need.",
    "version": "1.0.5",
    "releaseNotes": [
      "1.0.5. Adds .NET 11 targets alongside .NET 10. .NET 11 Android requires API 24. No API change.",
      "1.0.4. Documented pack artifact matches the shipped package. No API change."
    ],
    "capabilities": [
      "Manufacturer, model, OS, screen, density, architecture, RAM, battery.",
      "Hardware capability flags for NFC, Bluetooth, camera, biometric, GPS, flash.",
      "Tablet versus phone hint.",
      "One snapshot for telemetry and support."
    ]
  },
  {
    "slug": "plugin-maui-nfc-plus",
    "name": "Plugin.Maui.NfcPlus",
    "title": "Plugin.Maui.NfcPlus",
    "subtitle": "NDEF read/write, tag ID, attendance and inventory",
    "description": "Session-based NFC for MAUI: NDEF, tag IDs, read/write, foreground dispatch / reader sessions, and availability — for retail, attendance, assets, and vehicle apps.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.NfcPlus",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.NfcPlus",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Device & UX",
    "tags": [
      ".NET MAUI",
      "NFC",
      "NDEF",
      "C#"
    ],
    "abstract": "Plugin.Maui.NfcPlus is session-based NFC for MAUI on Android and iOS — not another 'scan a tag' wrapper. It exposes NDEF, tag IDs, read/write, foreground dispatch / reader sessions, and availability. A tag model carries IdHex, Text, Uri, Mime, IsWritable, and Technologies so retail, attendance, asset, and vehicle apps can look up a SKU or navigate a deep link from one read.",
    "version": "1.0.5",
    "releaseNotes": [
      "1.0.5. Adds .NET 11 targets alongside .NET 10. .NET 11 Android requires API 24. No API change.",
      "1.0.4. Documented pack artifact matches the shipped package. No API change."
    ],
    "capabilities": [
      "NDEF read and write.",
      "Stable tag ID for attendance and assets.",
      "Availability including Disabled with OpenSettingsAsync.",
      "Text, URI, and MIME payloads from one scan."
    ]
  },
  {
    "slug": "plugin-maui-app-lock",
    "name": "Plugin.Maui.AppLock",
    "title": "Plugin.Maui.AppLock",
    "subtitle": "Lock the app after background — Face ID, PIN, timer",
    "description": "Application-security workflow for MAUI: lock timer, lifecycle, and gate. Face ID, Touch ID, fingerprint, and device PIN are how the user unlocks — they are not the product.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.AppLock",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.AppLock",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Security & identity",
    "tags": [
      ".NET MAUI",
      "App Lock",
      "Biometrics",
      "C#"
    ],
    "abstract": "Plugin.Maui.AppLock is an application-security workflow for MAUI on Android and iOS. It is not another biometric API. Biometric plugins prove who the user is. AppLock owns the lock timer, lifecycle, and gate: app enters background, lock timer elapses, app returns, authentication, unlock. Face ID, Touch ID, fingerprint, and the device PIN are how the user unlocks.",
    "version": "1.0.8",
    "releaseNotes": [
      "1.0.8. Adds .NET 11 targets. Current nuget.org pack.",
      "1.0.6. Android library AAR includes a resource so project-reference sample builds succeed.",
      "If the automatic resume prompt throws, AuthenticationCompleted still fires with a failed result so the cover stays up."
    ],
    "capabilities": [
      "Configurable lock timer after background.",
      "Biometric and device-PIN unlock.",
      "RequireAuthenticationAsync gate for sensitive screens.",
      "Privacy cover while the app is locked.",
      "AuthenticationCompleted on auto-prompt failures."
    ]
  },
  {
    "slug": "plugin-maui-biometric",
    "name": "Plugin.Maui.BiometricPlus",
    "title": "Plugin.Maui.BiometricPlus",
    "subtitle": "One-shot Face ID, fingerprint, or device PIN",
    "description": "A one-shot biometric or device-PIN prompt for MAUI on Android and iOS. nuget.org reserved Plugin.Maui.Biometric; this package id is Plugin.Maui.BiometricPlus. Not an app-lock timer.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.Biometric",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.BiometricPlus",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Security & identity",
    "tags": [
      ".NET MAUI",
      "Biometrics",
      "Face ID",
      "C#"
    ],
    "abstract": "Plugin.Maui.BiometricPlus is a one-shot Face ID / fingerprint / device PIN prompt for MAUI. AppLock owns the lock timer, cover, and gate after background. This plugin answers AuthenticateAsync once and reports availability. Android uses AndroidX BiometricPrompt (API 23+). iOS uses LAContext; Face ID needs NSFaceIDUsageDescription. nuget.org already reserved Plugin.Maui.Biometric (FreakyAli), so the package id is Plugin.Maui.BiometricPlus while the repo stays Plugin.Maui.Biometric.",
    "version": "1.0.3",
    "releaseNotes": [
      "1.0.3. Adds .NET 11 targets. Current nuget.org pack.",
      "1.0.0. First stable release. GetAvailabilityAsync, AuthenticateAsync, AllowDeviceCredential. Package id Plugin.Maui.BiometricPlus."
    ],
    "installPackages": [
      "Plugin.Maui.BiometricPlus"
    ],
    "capabilities": [
      "GetAvailabilityAsync — Available / NotEnrolled / NotSupported.",
      "AuthenticateAsync with biometric only or device credential.",
      "UseBiometric plus Biometric.Current.",
      "Not an app-lock timer — use AppLock for that."
    ]
  },
  {
    "slug": "plugin-maui-screen-guard",
    "name": "Plugin.Maui.ScreenGuard",
    "title": "Plugin.Maui.ScreenGuard",
    "subtitle": "Screenshot and recents-thumbnail guard",
    "description": "Protects sensitive screens: FLAG_SECURE on Android blanks recents and blocks screenshots; iOS shows a capture overlay and reports recording. iOS cannot block screenshots.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.ScreenGuard",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.ScreenGuard",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Security & identity",
    "tags": [
      ".NET MAUI",
      "Privacy",
      "FLAG_SECURE",
      "C#"
    ],
    "abstract": "Plugin.Maui.ScreenGuard is a screenshot and recents guard for MAUI. Android sets FLAG_SECURE so recents are blank and screenshots are blocked. iOS cannot block screenshots; the plugin shows a capture overlay and raises CaptureStateChanged / IsCaptured when the screen is being recorded. Protect / Unprotect is reference-counted. SetProtected(page, true) ties a hold to a page. It is not AppLock and not FileVault.",
    "version": "1.0.3",
    "releaseNotes": [
      "1.0.3. Adds .NET 11 targets. Current nuget.org pack.",
      "1.0.0. First stable release. Protect / Unprotect, page helper, iOS CaptureStateChanged."
    ],
    "capabilities": [
      "Reference-counted Protect / Unprotect.",
      "ScreenGuard.SetProtected(page, true) for a single screen.",
      "Android FLAG_SECURE blanks recents and blocks screenshots.",
      "iOS capture overlay and CaptureStateChanged — not a screenshot block."
    ]
  },
  {
    "slug": "plugin-maui-keep-awake",
    "name": "Plugin.Maui.KeepAwake",
    "title": "Plugin.Maui.KeepAwake",
    "subtitle": "Reference-counted keep-screen-on",
    "description": "Keeps the screen on during scan, POS, or video with acquire / release counting. Uses FLAG_KEEP_SCREEN_ON on Android and IdleTimerDisabled on iOS — not a WakeLock.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.KeepAwake",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.KeepAwake",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Device & UX",
    "tags": [
      ".NET MAUI",
      "Keep awake",
      "Screen",
      "C#"
    ],
    "abstract": "Plugin.Maui.KeepAwake keeps the screen on for MAUI scan, POS, and video flows. Acquire() / Dispose is reference-counted so nested holds do not fight. SetEnabled(page, true) ties a hold to a page. Android uses WindowManagerFlags.KeepScreenOn, not a WAKE_LOCK. iOS sets UIApplication.SharedApplication.IdleTimerDisabled. It is not BackgroundTasks and not DeviceOrientationPlus.",
    "version": "1.0.3",
    "releaseNotes": [
      "1.0.3. Adds .NET 11 targets. Current nuget.org pack.",
      "1.0.0. First stable release. Acquire / Release, page helper, IsActive / ActiveCount."
    ],
    "capabilities": [
      "Reference-counted Acquire / Release.",
      "KeepAwake.SetEnabled(page, true) for a single screen.",
      "IsActive and ActiveCount.",
      "No WakeLock permission. Not OS background work."
    ]
  },
  {
    "slug": "plugin-maui-printing",
    "name": "Plugin.Maui.Printing",
    "title": "Plugin.Maui.Printing",
    "subtitle": "PDF, image, receipt, and Bluetooth thermal print",
    "description": "Print for MAUI: PDF, images, text, system / AirPrint, Bluetooth, and ESC/POS thermal printers — invoices, receipts, labels, tickets, and inspection reports.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.Printing",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.Printing",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Device & UX",
    "tags": [
      ".NET MAUI",
      "Print",
      "ESC/POS",
      "C#"
    ],
    "abstract": "Plugin.Maui.Printing is a print API for MAUI on Android and iOS. .NET MAUI has no first-class print API. Production apps still need invoices, receipts, labels, tickets, delivery challans, and vehicle inspection reports — often on a cheap Bluetooth thermal printer. The plugin abstracts PDF, images, text, system / AirPrint, Bluetooth, and ESC/POS thermal printers behind Printer.PrintAsync.",
    "version": "1.0.6",
    "releaseNotes": [
      "1.0.6. Adds .NET 11 targets. Current nuget.org pack.",
      "1.0.4. Android library AAR includes a resource so project-reference sample builds succeed. Documented pack artifact matches the shipped package."
    ],
    "capabilities": [
      "PDF, image, and text jobs.",
      "System and AirPrint printers.",
      "Bluetooth and ESC/POS thermal printers.",
      "Receipt builder with columns, QR, and cut."
    ]
  },
  {
    "slug": "plugin-maui-device-orientation-plus",
    "name": "Plugin.Maui.DeviceOrientationPlus",
    "title": "Plugin.Maui.DeviceOrientationPlus",
    "subtitle": "Lock and unlock landscape or portrait, per page",
    "description": "Lock, unlock, and listen for screen orientation in MAUI. DeviceDisplay orientation is read-only; this package is the missing write path for video, scanning, POS, and inspection.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.DeviceOrientationPlus",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.DeviceOrientationPlus",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Device & UX",
    "tags": [
      ".NET MAUI",
      "Orientation",
      "Landscape",
      "C#"
    ],
    "abstract": "Plugin.Maui.DeviceOrientationPlus locks, unlocks, and listens for screen orientation in MAUI on Android and iOS. DeviceDisplay.MainDisplayInfo.Orientation is read-only. This package is the missing write path: Orientation.Lock(Portrait), Unlock, SetAsync(Landscape), Changed, and a stack so a video page can lock landscape on top of a portrait lock and restore on disappear.",
    "version": "1.0.6",
    "releaseNotes": [
      "1.0.6. Adds .NET 11 targets. Current nuget.org pack.",
      "1.0.4. Documented pack artifact matches the shipped package. No API change."
    ],
    "capabilities": [
      "Lock portrait or landscape.",
      "Per-page lock in OnAppearing / OnDisappearing.",
      "Changed with previous, current, and locked state.",
      "Scoped locks that restore automatically."
    ]
  },
  {
    "slug": "plugin-maui-keyboard-manager",
    "name": "Plugin.Maui.KeyboardManager",
    "title": "Plugin.Maui.KeyboardManager",
    "subtitle": "Hide, show, dismiss, resize, and safe-area keyboard",
    "description": "Soft-keyboard control for MAUI: hide, show, dismiss-on-tap, resize/pan/safe-area avoidance, visibility, height, and focus — without platform #if on every page.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.KeyboardManager",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.KeyboardManager",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Device & UX",
    "tags": [
      ".NET MAUI",
      "Keyboard",
      "IME",
      "C#"
    ],
    "abstract": "Plugin.Maui.KeyboardManager is soft-keyboard control for MAUI on Android and iOS. Hide, show, dismiss on tap outside, resize/pan/safe-area avoidance, visibility, height, and focus — without platform #if in every page. UseKeyboardManager is optional; Hide() works without it. Register when you want IME listeners, avoidance, and tap-outside wired at startup.",
    "version": "1.0.5",
    "releaseNotes": [
      "1.0.5. Adds .NET 11 targets alongside .NET 10. .NET 11 Android requires API 24. No API change.",
      "1.0.4. Documented pack artifact matches the shipped package. No API change."
    ],
    "capabilities": [
      "Hide and show the IME, including Show(entry).",
      "Dismiss on tap outside a field.",
      "Resize, pan, and safe-area avoidance.",
      "Visibility, height, insets, and focus events."
    ]
  },
  {
    "slug": "plugin-maui-form-validation",
    "name": "Plugin.Maui.FormValidation",
    "title": "Plugin.Maui.FormValidation",
    "subtitle": "Rules next to the model, Validation.For in XAML",
    "description": "Mobile-first validation for MAUI: fluent rules on the view-model (required, email, phone, URL, min/max) and a XAML Validation.For attached property.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.FormValidation",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.FormValidation",
    "language": "C#",
    "category": "maui-plugin",
    "group": "Device & UX",
    "tags": [
      ".NET MAUI",
      "Validation",
      "XAML",
      "C#"
    ],
    "abstract": "Plugin.Maui.FormValidation is a mobile-first validation library for MAUI on Android and iOS. Rules live next to the model. XAML stays a property name.",
    "version": "1.0.5",
    "releaseNotes": [
      "1.0.5. Adds .NET 11 targets. Current nuget.org pack."
    ],
    "capabilities": [
      "Required, email, phone, URL, numeric, min/max, min length, equal-to.",
      "Conditional rules.",
      "Lost-focus or submit-style triggers.",
      "XAML that names the property, not the error label."
    ]
  },
  {
    "slug": "plugin-maui-community-toolkit-plus",
    "name": "Plugin.Maui.CommunityToolkitPlus",
    "title": "Plugin.Maui.CommunityToolkitPlus",
    "subtitle": "Opt-in production extras on top of CommunityToolkit.Maui",
    "description": "Unofficial, opt-in production extensions built on CommunityToolkit.Maui for .NET MAUI on Android and iOS — accessibility auditing, state restoration, upgrade guard, trusted time, app integrity, wallet passes, and privacy consent.",
    "github": "https://github.com/nuvyntralabs/Plugin.Maui.CommunityToolkitPlus",
    "nuget": "https://www.nuget.org/packages/Plugin.Maui.CommunityToolkitPlus",
    "language": "C#",
    "category": "maui-plugin",
    "group": "App services",
    "tags": [
      ".NET MAUI",
      "CommunityToolkit",
      "Accessibility",
      "C#"
    ],
    "abstract": "Plugin.Maui.CommunityToolkitPlus is an unofficial, opt-in layer of production extensions that sit above CommunityToolkit.Maui. All seven modules ship in one assembly and every module is disabled until explicitly enabled: accessibility visual-tree auditing with SARIF export, Shell state restoration after process death, journaled upgrade migrations with safe mode, tamper-aware trusted time from a host ITimeSource plus HTTP Date URLs, App Attest / Play Integrity challenge-and-proof, Apple Wallet and Google Wallet pass handoff, and a versioned privacy-consent ledger with SDK activation gates.",
    "version": "1.0.3",
    "releaseNotes": [
      "1.0.3. Adds .NET 11 targets. Current nuget.org pack.",
      "1.0.1. HTTP Date sources register alongside a host ITimeSource so Trusted Time no longer collides in DI."
    ],
    "capabilities": [
      "Accessibility audit — visual tree scan for missing labels, small targets, contrast, and clipped text with JSON and SARIF export.",
      "State restoration — Shell route and contributor checkpoints that survive process death.",
      "Upgrade guard — idempotent journaled migrations and startup-loop safe mode.",
      "Trusted time — host ITimeSource plus HTTPS / HTTP Date sources, with outlier rejection and wall-clock jump detection.",
      "App integrity — App Attest (iOS) and Play Integrity (Android) challenge-and-proof for backend verification.",
      "Wallet passes — .pkpass handoff on iOS and Google Wallet save URL on Android.",
      "Privacy consent — versioned purpose ledger with revocation, expiry, and SDK activation gates."
    ]
  },
  {
    "slug": "nuvyntralabs-net-guard",
    "name": "NuvyntraLabs.NET.Guard",
    "title": "Guard",
    "subtitle": "Null, empty, positive, and range checks at a public boundary",
    "description": "Four argument checks that throw BCL exceptions and return the checked value. net8.0, net9.0, net10.0, and net11.0. Version 0.1.2 is in source and is not on nuget.org yet.",
    "github": "https://github.com/nuvyntralabs/NuvyntraLabs.NET.Guard",
    "nuget": null,
    "language": "C#",
    "category": "shared-library",
    "group": "Shared libraries",
    "tags": [".NET", "Guard", "Arguments"],
    "abstract": "NuvyntraLabs.NET.Guard is for a public method that should reject null, empty, non-positive, or out-of-range input and then use the same value. CallerArgumentExpression names the argument. Prefer ArgumentNullException.ThrowIfNull, then Ardalis.GuardClauses, when those already match the host. There is no custom exception type and no GuardAgainst vocabulary.",
    "installPackages": ["NuvyntraLabs.NET.Guard"],
    "sample": "object request = Guard.NotNull(request);\nstring name = Guard.NotEmpty(name);\ndecimal amount = Guard.Positive(amount);\nint age = Guard.InRange(age, 18, 100);",
    "capabilities": [
      "NotNull throws ArgumentNullException and returns the reference.",
      "NotEmpty throws ArgumentException for null, empty, or whitespace.",
      "Positive throws ArgumentOutOfRangeException when the number is not greater than zero.",
      "InRange throws ArgumentOutOfRangeException when the value is outside the inclusive bounds.",
      "No package dependencies. Nullable, trim, and Native AOT compatible. Plugins do not reference it."
    ]
  },
  {
    "slug": "nuvyntralabs-net-datamask",
    "name": "NuvyntraLabs.NET.DataMask",
    "title": "DataMask",
    "subtitle": "Mask a phone, PAN, card, or connection string before it is logged",
    "description": "Static masking for phone, email, card, Aadhaar, PAN, GSTIN, JWT, API key, connection string, and named JSON properties. null returns an empty string. A value that does not match the expected shape is masked entirely. Version 0.1.2 is in source and is not on nuget.org yet.",
    "github": "https://github.com/nuvyntralabs/NuvyntraLabs.NET.DataMask",
    "nuget": null,
    "language": "C#",
    "category": "shared-library",
    "group": "Shared libraries",
    "tags": [".NET", "Logging", "Redaction"],
    "abstract": "NuvyntraLabs.NET.DataMask hides a known sensitive string before it hits a log. These methods do not throw. Prefer Microsoft.Extensions.Compliance.Redaction when the host already classifies data. Extension methods (MaskPhone, MaskEmail, MaskCard, MaskAadhaar, MaskPan, MaskGstin) live in NuvyntraLabs.NET.DataMask.Extensions so a global using does not attach them to every string. Card masking is a logging aid, not a PCI scope reduction. There is no dedicated CVV method.",
    "installPackages": ["NuvyntraLabs.NET.DataMask"],
    "sample": "DataMask.Phone(\"9876543210\");          // ******3210\nDataMask.Email(\"john.doe@gmail.com\");  // j*******@gmail.com\nDataMask.Card(\"4111 1111 1111 1111\");  // **** **** **** 1111\nDataMask.Pan(\"ABCDE1234F\");            // *****1234F\nDataMask.ConnectionString(\"Server=localhost;Password=secret;User Id=sa\");\n                                     // Server=localhost;Password=***;User Id=sa",
    "capabilities": [
      "Phone and card keep the last 4 digits. Separators stay. Fewer than 4 digits masks the whole string.",
      "Email keeps the first character of the local part and the domain.",
      "Aadhaar keeps the last 4 digits as **** **** nnnn when 12 digits remain.",
      "PAN keeps the four digits and the final character. GSTIN keeps the first 2 and last 3 of a 15-character id.",
      "JWT keeps the header segment. An API key of at least 12 characters keeps the first 4 and last 4.",
      "Connection strings keep non-secret keys. Password, Pwd, AccountKey, SharedAccessKey, SharedAccessSignature, AccessToken, ClientSecret, and ApiKey become ***.",
      "JSON walks nested objects and arrays. Default names include password, token, pan, aadhaar, gstin, card, and cvv. Match is ordinal ignore-case."
    ]
  },
  {
    "slug": "nuvyntralabs-net-timekit",
    "name": "NuvyntraLabs.NET.TimeKit",
    "title": "TimeKit",
    "subtitle": "Business days, month and quarter bounds, Unix time, and IANA zones",
    "description": "Weekend and business-day arithmetic, month and quarter bounds, Unix timestamps, and DateTimeOffset conversion to an IANA time zone. Version 0.1.2 is in source and is not on nuget.org yet.",
    "github": "https://github.com/nuvyntralabs/NuvyntraLabs.NET.TimeKit",
    "nuget": null,
    "language": "C#",
    "category": "shared-library",
    "group": "Shared libraries",
    "tags": [".NET", "Dates", "Time zones"],
    "abstract": "NuvyntraLabs.NET.TimeKit covers a weekend rule, a host-supplied holiday set, and an IANA zone. Prefer NodaTime when the host needs a chronology. IsWeekend is Saturday and Sunday and does not consult a calendar. There is no holiday database and no DateTime overload.",
    "installPackages": ["NuvyntraLabs.NET.TimeKit"],
    "sample": "date.IsBusinessDay();\ndate.AddBusinessDays(5);\ndate.AddBusinessDays(1, calendar);\ndate.StartOfMonth();\ndate.EndOfQuarter();\ninstant.ToUnixTimestamp();\ninstant.ToTimeZone(\"Asia/Kolkata\");",
    "capabilities": [
      "WeekendCalendar treats Saturday and Sunday as closed. It is the default.",
      "HolidayCalendar wraps another calendar and removes a host-supplied set of DateOnly holidays.",
      "AddBusinessDays does not count the start date. Zero returns the same date, including a weekend. A negative count walks backward.",
      "A calendar that never opens throws InvalidOperationException.",
      "StartOfMonth and EndOfQuarter use calendar quarters (Jan–Mar, Apr–Jun, Jul–Sep, Oct–Dec).",
      "ToTimeZone calls TimeZoneInfo.FindSystemTimeZoneById. An unknown id throws TimeZoneNotFoundException."
    ]
  },
  {
    "slug": "nuvyntralabs-net-identifiers",
    "name": "NuvyntraLabs.NET.Identifiers",
    "title": "Identifiers",
    "subtitle": "PAN format, GSTIN checksum, Aadhaar Verhoeff, and IBAN mod-97",
    "description": "Boolean checks for a PAN, a GSTIN checksum, an Aadhaar Verhoeff checksum, and an IBAN. None of the methods throw, and none of them mask. Version 0.1.2 is in source and is not on nuget.org yet.",
    "github": "https://github.com/nuvyntralabs/NuvyntraLabs.NET.Identifiers",
    "nuget": null,
    "language": "C#",
    "category": "shared-library",
    "group": "Shared libraries",
    "tags": [".NET", "PAN", "GSTIN", "IBAN"],
    "abstract": "NuvyntraLabs.NET.Identifiers answers whether a tax or bank identifier matches its format and checksum. Email, phone, and required fields stay on Plugin.Maui.FormValidation. Masking stays on DataMask. Input is trimmed or space-stripped, then compared in uppercase.",
    "installPackages": ["NuvyntraLabs.NET.Identifiers"],
    "sample": "Pan.IsValid(\"ABCDE1234F\");\nGstin.IsValid(\"27AAPFU0939F1ZV\");\nAadhaar.IsValid(\"2341 2341 2346\");\nIban.IsValid(\"GB82 WEST 1234 5698 7654 32\");",
    "capabilities": [
      "Pan.IsValid accepts ^[A-Z]{5}[0-9]{4}[A-Z]$. PAN has no checksum.",
      "Gstin.IsValid requires 15 characters, state 01–38, an embedded PAN, an entity code, Z, and the mod-36 checksum.",
      "Aadhaar.IsValid requires 12 digits and a Verhoeff checksum. Spaces are ignored.",
      "Iban.IsValid requires a known country length and a mod-97 checksum of 1. Spaces are ignored."
    ]
  },
  {
    "slug": "nuvyntralabs-net-result",
    "name": "NuvyntraLabs.NET.Result",
    "title": "Result",
    "subtitle": "A success value or a typed error without throwing",
    "description": "Result<T> and Result for a call that can fail without throwing. A page checks IsSuccess. Version 0.1.2 is in source and is not on nuget.org yet.",
    "github": "https://github.com/nuvyntralabs/NuvyntraLabs.NET.Result",
    "nuget": null,
    "language": "C#",
    "category": "shared-library",
    "group": "Shared libraries",
    "tags": [".NET", "Result", "Errors"],
    "abstract": "NuvyntraLabs.NET.Result returns a success value or an Error. Prefer ErrorOr when the host wants a larger result library. Value throws InvalidOperationException on failure. Error throws on success. Failure(null) throws ArgumentNullException. Match is the only functional method. There is no Map, Bind, or LINQ operator, and no ASP.NET Core ProblemDetails adapter.",
    "installPackages": ["NuvyntraLabs.NET.Result"],
    "sample": "Result<User> found = Result<User>.Success(user);\nResult<User> missing = Result<User>.Failure(new NotFoundError(\"User is missing.\"));\nResult done = Result.Success();\nstring label = found.Match(value => value.Name, error => error.Code);",
    "capabilities": [
      "Result<T> is a success value or an Error. Result is success or an Error with no value.",
      "Error requires a Code and a Message.",
      "ValidationError uses code validation and adds a property name.",
      "NotFoundError uses code not_found.",
      "Match is the read path. There is no Map, Bind, or LINQ operator."
    ]
  },
  {
    "slug": "nuvyntralabs-net-objectkit",
    "name": "NuvyntraLabs.NET.ObjectKit",
    "title": "ObjectKit",
    "subtitle": "Source-generated structural copy and equality",
    "description": "A source generator that emits Copy and equality for a partial class marked [Copyable]. There is no reflection fallback. Version 0.1.2 is in source and is not on nuget.org yet.",
    "github": "https://github.com/nuvyntralabs/NuvyntraLabs.NET.ObjectKit",
    "nuget": null,
    "language": "C#",
    "category": "shared-library",
    "group": "Shared libraries",
    "tags": [".NET", "Source generator", "Equality"],
    "abstract": "NuvyntraLabs.NET.ObjectKit copies and compares a marked class without reflection. Prefer Mapperly for object-to-object mapping. The type must be a non-generic, non-nested, concrete partial class with a public parameterless constructor. Copied members are public properties with a public getter and a public set or init accessor. Supported types are string, enums, value types, and Nullable<T>. If the generator cannot copy the type, the build fails.",
    "installPackages": ["NuvyntraLabs.NET.ObjectKit"],
    "sample": "[Copyable]\npublic partial class Person\n{\n    public string Name { get; set; } = \"\";\n    public int Age { get; set; }\n}\n\nPerson copy = person.Copy();\nbool same = person.Equals(copy);",
    "capabilities": [
      "Inherited properties are copied. Static properties and indexers are skipped. A keyword property name is emitted with @.",
      "OBK001–OBK006 reject a non-class, a non-partial, abstract or static, generic, nested, or constructor-less type.",
      "OBK007–OBK009 reject a property with no public getter, no public set or init, or a type that is not a string, enum, or value type.",
      "The generator ships inside the package. Nullable, trim, and Native AOT compatible."
    ]
  }
];

export const nugetPackages = packages.filter((item) => item.nuget);

export const documentedPackages = packages.filter((item) => item.guides);

export function getPackageBySlug(slug: string): PackageDoc | undefined {
  return packages.find((item) => item.slug === slug);
}

export function getRelatedPackages(pkg: PackageDoc, limit = 3): PackageDoc[] {
  return packages
    .filter((item) => item.slug !== pkg.slug && item.group === pkg.group)
    .slice(0, limit);
}
