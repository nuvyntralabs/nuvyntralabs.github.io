export const mvvmExpressSlug = "plugin-maui-mvvmexpress";

export const vscodeMarketplaceSearch =
  "https://marketplace.visualstudio.com/items?itemName=nuvyntralabs.mvvmexpress";

export const visualStudioMarketplaceSearch =
  "https://marketplace.visualstudio.com/items?itemName=nuvyntralabs.MVVMExpres-Visual-Studio";

export const mvvmExpressStatus = {
  version: "1.3.1",
  note: "Current NuGet is 1.3.1: Phases 8–10 on the 1.0 SemVer lock. One registration path, [NotifyDependsOn], analyzers, CommunityToolkit ViewModel interop, IModule / AddModule, modal stack, UseDeepLinks / UseSecureSessionAuth, SectionHostView, MvvmSearch, ILLink roots, and 1.0 contract tests. Plugin.Maui.MVVMExpress.Templates (dotnet new mvvmexpress / mvvmexpress-page). VS Code and Visual Studio Marketplace extensions pin the same 1.3.1 pack. SemVer lock remains 1.0.0 — UseAuth<TChallenge>(), UseNavigationPage + replace-root, SectionHostViewModel, SnapshotCollection. Supported: Android, iOS, Mac Catalyst, and Windows (single-window). Sibling adapters stay Android + iOS. Breaking change = major version.",
} as const;

export type DocBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "code"; code: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "callout"; title: string; text: string }
  | { type: "link"; href: string; label: string; note?: string }
  | { type: "img"; src: string; alt: string };

export interface DocSection {
  id: string;
  title: string;
  blocks: DocBlock[];
}

export const packageFamily: { name: string; purpose: string; status: string; nuget: string | null }[] = [
  {
    name: "Plugin.Maui.MVVMExpress.Core",
    purpose: "Observable model, commands, ViewModel, SectionHost, IModule, navigator/cache/auth abstractions, state, outcome, messaging",
    status: "Implemented + tests",
    nuget: "https://www.nuget.org/packages/Plugin.Maui.MVVMExpress.Core",
  },
  {
    name: "Plugin.Maui.MVVMExpress",
    purpose: "UseMvvmExpress, UseAuth, UseDeepLinks, UseSecureSessionAuth, MauiMainThread, SectionHostView, MvvmSearch, auto lifecycle, BusyOverlayBehavior, AsyncStateView",
    status: "Implemented",
    nuget: "https://www.nuget.org/packages/Plugin.Maui.MVVMExpress",
  },
  {
    name: "Plugin.Maui.MVVMExpress.Navigation",
    purpose: "MauiShellNavigator + MauiPageNavigator, UseNavigationPage / UseShell, replace-root, PushModalAsync / PopModalAsync",
    status: "Implemented + tests",
    nuget: "https://www.nuget.org/packages/Plugin.Maui.MVVMExpress.Navigation",
  },
  {
    name: "Plugin.Maui.MVVMExpress.Dialogs",
    purpose: "IDialogs + MauiDialogs + MauiNotifier (Window.AddOverlay toast)",
    status: "Implemented + tests",
    nuget: "https://www.nuget.org/packages/Plugin.Maui.MVVMExpress.Dialogs",
  },
  {
    name: "Plugin.Maui.MVVMExpress.Validation",
    purpose: "DataAnnotations + IValidator + MustMatch + ILLink trim roots",
    status: "Implemented + tests",
    nuget: "https://www.nuget.org/packages/Plugin.Maui.MVVMExpress.Validation",
  },
  {
    name: "Plugin.Maui.MVVMExpress.Pagination",
    purpose: "PagedCollection<T>, SnapshotCollection<T>, SearchQuery.CommittedText, CollectionBind.AsyncFetch",
    status: "Implemented + tests",
    nuget: "https://www.nuget.org/packages/Plugin.Maui.MVVMExpress.Pagination",
  },
  {
    name: "Plugin.Maui.MVVMExpress.Testing",
    purpose: "LeakProbe, ScaleProfile, FakeDialogs, FakeNavigator, FakeMainThread, FakeConnectivity, FakeMessageHub, ScopedNavigator",
    status: "Implemented + tests",
    nuget: "https://www.nuget.org/packages/Plugin.Maui.MVVMExpress.Testing",
  },
  {
    name: "Plugin.Maui.MVVMExpress.Reactive",
    purpose: "IPropertyObservable / CombineLatest — no System.Reactive required",
    status: "Implemented + tests",
    nuget: "https://www.nuget.org/packages/Plugin.Maui.MVVMExpress.Reactive",
  },
  {
    name: "Plugin.Maui.MVVMExpress.SourceGenerators",
    purpose: "[Notify], [NotifyDependsOn], commands, register, routes, persist, auth, MVVME001–013 analyzers",
    status: "Implemented + snapshot tests",
    nuget: "https://www.nuget.org/packages/Plugin.Maui.MVVMExpress.SourceGenerators",
  },
  {
    name: "Plugin.Maui.MVVMExpress.Compatibility.CommunityToolkit",
    purpose: "CommunityToolkitMessageHub plus ObservableObject ViewModel interop (INavigator / IDialogs)",
    status: "Implemented + tests",
    nuget: "https://www.nuget.org/packages/Plugin.Maui.MVVMExpress.Compatibility.CommunityToolkit",
  },
  {
    name: "Plugin.Maui.MVVMExpress.Templates",
    purpose: "dotnet new mvvmexpress (app) and mvvmexpress-page (XAML + ViewModel + service)",
    status: "Implemented",
    nuget: "https://www.nuget.org/packages/Plugin.Maui.MVVMExpress.Templates",
  },
];

export const technicalSections: DocSection[] = [
  {
    id: "status",
    title: "Status",
    blocks: [
      {
        type: "callout",
        title: "1.3.1",
        text: "Current packages are 1.3.1. 1.3.1 adds .NET 11 targets alongside .NET 10. Phases 8–10 shipped in 1.3.0 on the 1.0 SemVer lock (signed off 2026-09-02): public 1.x APIs stay source-compatible; breaking changes wait for 2.0.0. Phase 8 is one registration path — UseMvvmExpress + generated [RegisterView] / [Route] maps pages without a required Map callback — plus [NotifyDependsOn], CommunityToolkit ObservableObject interop, and MVVME001–003. Phase 9 is IModule / AddModule<T>(), PushModalAsync / PopModalAsync, UseDeepLinks / UseSecureSessionAuth (fail closed), SectionHostView, MvvmSearch, and CollectionBind.AsyncFetch. Phase 10 is MVVME010–013, ILLink roots for Core forms, Navigation, Dialogs, and Pagination, and 1.0 Contract.Tests. Marketplace IDE wrappers are 1.3.1. The dotnet new scaffold still references the 1.3.0 packages. UseAuth<TChallenge>() wraps GuardedNavigator. UseNavigationPage and UseShell are equal hosts; generated maps apply before an optional Map callback. Host / Navigation / Dialogs support Android, iOS, Mac Catalyst, and Windows as a single-window host. Sibling MauiEssentials adapters stay Android + iOS.",
      },
      {
        type: "p",
        text: "Product name is MVVMExpress (MVVM + Express). Package prefix is Plugin.Maui.MVVMExpress. Core targets net10.0 and net11.0 and does not reference Microsoft.Maui.Controls. Manual INotifyPropertyChanged and hand-written commands are first-class; generators are an accelerator, not a requirement.",
      },
    ],
  },
  {
    id: "why",
    title: "Why this exists",
    blocks: [
      {
        type: "p",
        text: "A production MAUI app needs more than INotifyPropertyChanged and ICommand: ViewModel lifecycle bound to page lifetime, async work with cancellation, timeout, retry, and busy state, strongly typed navigation, UI state richer than a boolean IsBusy, and testable ViewModels with no static MAUI calls.",
      },
      {
        type: "ul",
        items: [
          "CommunityToolkit.Mvvm covers properties, commands, and messaging.",
          "Prism.Maui covers page navigation and dialogs. It does not support Shell.",
          "ReactiveUI covers observable pipelines and activation, and requires System.Reactive.",
        ],
      },
      {
        type: "p",
        text: "None of those, alone, is a MAUI-first operation + state + scope framework. Combining all three creates package, namespace, and mental-model collisions. MVVMExpress is that shell. It is not a fork of those libraries. Capability work — captive portal, HTTP cache, offline sync, form XAML, flags, deep links — stays in focused MauiEssentials plugins.",
      },
    ],
  },
  {
    id: "principles",
    title: "Design principles",
    blocks: [
      {
        type: "ol",
        items: [
          "Core is UI-framework-free. Plugin.Maui.MVVMExpress.Core must not reference Microsoft.Maui.Controls.",
          "Optional means optional. Navigation, dialogs, validation, reactive, pagination, and generators are separate packages.",
          "Interfaces at the ViewModel boundary. ViewModels depend on INavigator, IDialogs, IMainThread, IConnectivityProbe — never on Shell, Page.DisplayAlert, or MainThread statics.",
          "Async-first, cancellation-first. Every public async API accepts CancellationToken.",
          "No hidden global state. No static service locator in Core.",
          "Compose MauiEssentials. Connectivity, cache, offline, permissions, flags, deep links, and secure session are adapter surfaces, not new engines.",
          "Source generators are an accelerator, not a requirement.",
          "AOT and trimming are default constraints. Reflection-based registration is a debug fallback.",
          "Do not silently swallow exceptions. Every catch transforms to Outcome, calls IErrorSink, logs and rethrows, or maps OperationCanceledException to Cancelled.",
          "One window is not the app. Navigation, dialogs, and scopes are keyed by window context, not Application.Current.MainPage.",
        ],
      },
    ],
  },
  {
    id: "packages",
    title: "Package architecture",
    blocks: [
      {
        type: "code",
        code: `                    Application (MAUI host)
                    UseMvvmExpress / AddMvvmExpress
                    AddGeneratedViewModels
                               │
     ┌────────────┬────────────┼────────────┬────────────┐
     ▼            ▼            ▼            ▼            ▼
 Navigation    Dialogs    Validation   Pagination    Reactive
 Shell or      alerts +     IValidator   Paged +      CombineLatest
 NavPage       toast                     Snapshot
     │            │            │            │            │
     └────────────┴──────┬─────┴────────────┴────────────┘
                         ▼
                   Host package
              (lifecycle, DI, dispatcher,
               MauiWindowContext)
                         │
                         ▼
                        Core
         (forms, pipeline, scopes, cache,
          SectionHost; no MAUI, no Rx)
                         │
         optional adapters ──── sibling plugins
         NetworkMonitor · ApiCache · OfflineSync
         SecureSession · FormValidation · FeatureFlags
         DeepLinks · PermissionFlow

Plugin.Maui.MVVMExpress.SourceGenerators     [Notify], [NotifyDependsOn], register, routes, analyzers
Plugin.Maui.MVVMExpress.Compatibility.CommunityToolkit
Plugin.Maui.MVVMExpress.Testing              net11.0 fakes
Plugin.Maui.MVVMExpress.Templates            dotnet new mvvmexpress`,
      },
      {
        type: "p",
        text: "Sibling plugins are never PackageReferences of MVVMExpress packages. The app wires NetworkMonitor, ApiCache, OfflineSync, SecureSession, FormValidation, FeatureFlags, DeepLinks, and PermissionFlow through the Core abstractions.",
      },
      {
        type: "table",
        headers: ["Layer", "Owns", "Must not own"],
        rows: [
          ["View (Page / Shell)", "BindingContext, lifecycle behavior", "Business work, alerts, navigation"],
          ["ViewModel", "Commands, AsyncState, Outcome", "Page, Shell.Current, DisplayAlert"],
          ["Application services", "Repositories, catalogs, auth", "UI types"],
          ["Adapters", "MauiEssentials / MAUI / backends", "ViewModel logic"],
        ],
      },
    ],
  },
  {
    id: "core",
    title: "Core subsystems",
    blocks: [
      {
        type: "p",
        text: "ObservableModel implements INotifyPropertyChanged and INotifyPropertyChanging. SetProperty skips notify when the value is unchanged. Event args are cached by property name. NotifyDependsOn raises dependent properties without a PropertyChanged(null) blast. [NotifyDependsOn] on a computed property generates that wiring so FullName from First + Last does not need the Reactive package. Hand-written SetProperty stays an escape hatch (ManualCounterViewModel).",
      },
      {
        type: "p",
        text: "ViewModel adds Status, IsBusy, ViewModelCancellationToken, InitializeAsync / OnAppearingAsync / OnDisappearingAsync, and ExecuteAsync. Dispose cancels the token. The token stays readable after dispose (IsCancellationRequested is true). PageViewModel adds INavigable and optional INavigator / IDialogs. Typed args are applied via IAcceptNavArgs<T>.Accept / IAcceptNavQuery.Accept before initialize.",
      },
      {
        type: "code",
        code: `Construct (DI)
  → Accept(args) / Accept(query)    when IAcceptNavArgs / IAcceptNavQuery
  → InitializeAsync(token)          once
  → OnNavigatedToAsync(token)
  → OnAppearingAsync(token)
  → OnDisappearingAsync(token)
  → OnNavigatedFromAsync(token)
  → Dispose  (cancels ViewModelCancellationToken)`,
      },
      {
        type: "p",
        text: "ModelCommand / AsyncModelCommand (and generic variants) sit on IOperationExecutor: CanExecute → concurrency gate → timeout → retry → execute → IsRunning → error sink → Outcome. ConcurrencyMode values are Prevent, CancelPrevious, Queue, Allow, and Replace. Timeout, retry, Debounce, and Throttle ship on AsyncCommandOptions. CanExecuteChanged, IsRunning, and State raise on IMainThread. CanExecuteChanged is a weak event so a Button on a popped page does not pin the command. ICommand.Execute never throws — failures go to IErrorSink / IDialogs. ExecuteAsync still rethrows.",
      },
      {
        type: "p",
        text: "AsyncState<T> is the bindable UI status object: Status, Data, Error, Exception, Timestamp, plus IsLoading / IsRefreshing / IsEmpty / HasError / IsSuccess. ViewModelStatus values are Idle, Loading, Refreshing, Saving, Success, Empty, Error, Offline, Unauthorized, and Cancelled. LoadAsync and RefreshAsync return Outcome<T>.",
      },
      {
        type: "p",
        text: "Outcome / Outcome<T> is the library result type — success or failure with code, message, exception, validation, and metadata. It is named Outcome so it does not fight FluentResults, LanguageExt, or app-level Result<T> types.",
      },
      {
        type: "p",
        text: "IMessageHub defaults to weak subscribe. The handler signature is Action<TRecipient, TMessage> so the delegate does not capture the ViewModel. Strong subscribe is explicit. ObservableRangeCollection.AddRange / ReplaceRange raise one CollectionChanged Reset — required for mid and large lists.",
      },
    ],
  },
  {
    id: "navigation",
    title: "Navigation model",
    blocks: [
      {
        type: "p",
        text: "INavigator is host-agnostic. UseNavigationPage is the first-class host for login → replace-root → push. UseShell is an equal host for flyout, tabs, and // absolute routes. MauiPageNavigator and MauiShellNavigator hop to IMainThread before constructing a Page or calling Shell.GoToAsync. Off-thread new Page() throws “Page factory must run on the main thread.”",
      },
      {
        type: "ul",
        items: [
          "URI stack on every host: Current, Stack, ModalStack, CanGoBack, History, GoBackAsync, PopToRootAsync, ReplaceAsync, ResetAsync / ReplaceRootAsync, PushModalAsync / PopModalAsync.",
          "ResetAsync on MauiPageNavigator replaces window.Page with a NavigationPage. It does not PopToRoot + Push onto the old root.",
          "UseNavigationPage / UseShell apply generated [RegisterView] / [Route] maps before an optional Map callback.",
          "MauiVisualTree unwraps NavigationPage.CurrentPage so guards see the visible page BindingContext.",
          "SectionHostViewModel switches tabs in place. Bind SectionHostView to SelectCommand and CurrentKey — do not write visibility flippers.",
          "UseAuth<TChallenge>() wraps GuardedNavigator. UseSecureSessionAuth() is the production IAuthState adapter (fail closed if the sibling package is missing). Do not reconstruct the guard.",
          "UseDeepLinks() maps a URI onto INavigator, [Route], and the auth challenge. Missing Plugin.Maui.DeepLinks throws — it is never a silent no-op.",
          "ViewModels never call Shell.Current or MAUI MainThread statics. IMainThread is the only marshal API. MVVME001 flags Shell.Current / Page.DisplayAlert in a ViewModel.",
        ],
      },
    ],
  },
  {
    id: "naming",
    title: "Naming — no collisions",
    blocks: [
      {
        type: "p",
        text: "Core type names must not collide with CommunityToolkit.Mvvm or Prism when both are referenced.",
      },
      {
        type: "table",
        headers: ["Concept", "MVVMExpress", "Avoid copying"],
        rows: [
          ["Observable base", "ObservableModel", "ObservableObject"],
          ["ViewModel base", "ViewModel / PageViewModel", "Prism BindableBase"],
          ["Sync command", "ModelCommand", "RelayCommand, DelegateCommand"],
          ["Async command", "AsyncModelCommand", "AsyncRelayCommand, ReactiveCommand"],
          ["Notify attribute", "[Notify] / [NotifyAlso] / [NotifyDependsOn]", "[ObservableProperty]"],
          ["Messenger", "IMessageHub", "IMessenger, IEventAggregator"],
          ["Navigation", "INavigator", "INavigationService"],
          ["Dialogs", "IDialogs", "IDialogService"],
          ["Parameters", "typed records / IAcceptNavArgs<T> / IAcceptNavQuery", "INavigationParameters"],
          ["Result", "Outcome / Outcome<T>", "competing Result<T> packages"],
        ],
      },
      {
        type: "p",
        text: "The Comparison page has the side-by-side syntax map ([Notify] versus [ObservableProperty], INavigator versus INavigationService). The attribute is [ModelCommand] / [AsyncModelCommand], not [Command].",
      },
    ],
  },
  {
    id: "comparison",
    title: "Feature comparison",
    blocks: [
      {
        type: "p",
        text: "Designed product surface, validated 2026-09-01 against CommunityToolkit.Mvvm 8.4, Prism.Maui 9, and ReactiveUI. This table does not claim MVVMExpress is faster than the others. Shipping versus designed is tracked in the repository FEATURE-MATRIX.md.",
      },
      {
        type: "table",
        headers: ["Feature", "MVVMExpress", "CommunityToolkit.Mvvm", "Prism.Maui", "ReactiveUI"],
        rows: [
          ["Observable properties", "Yes", "Yes", "Yes", "Yes"],
          ["Commands / async commands", "Yes", "Yes", "Yes / Partial", "Yes"],
          ["Source generators", "Yes ([Notify], [NotifyDependsOn], commands, register, routes)", "Yes", "No", "Yes"],
          ["Navigation (Shell or page)", "Yes (Shell + page + modal)", "No", "Yes (page only)", "Yes"],
          ["Lifecycle + cancellation", "Yes", "No", "Yes", "Yes"],
          ["Dialogs / toast", "Yes", "Separate", "Yes", "Extensions"],
          ["Validation", "Yes", "Yes", "Extensions", "Yes"],
          ["Reactive derived state", "Yes (CombineLatest; Rx optional)", "No", "No", "Yes (Rx required)"],
          ["Pagination + refresh + search", "Yes", "No", "Extensions", "Extensions"],
          ["Offline / cache abstractions", "Yes (adapters)", "No", "No", "Extensions"],
          ["Unified AsyncState<T>", "Yes", "No", "No", "Extensions"],
          ["Typed navigation record args", "Yes", "No", "No (dictionary / URI)", "Partial"],
          ["Memory-leak GC tests", "Yes (VM, command, Button pop, messenger)", "Partial", "Partial", "Partial"],
          ["Small / mid / large list batching", "Yes (AddRange)", "App code", "App code", "App / Rx"],
          ["Testing package", "Yes", "Partial", "Yes", "Yes"],
        ],
      },
    ],
  },
  {
    id: "memory",
    title: "Memory, leaks, and scale",
    blocks: [
      {
        type: "table",
        headers: ["Scale", "List size", "Guarantee"],
        rows: [
          ["Small", "200", "Cheap notify; per-item Add is acceptable"],
          ["Mid", "5,000", "AddRange → one Reset"],
          ["Large", "50,000", "Same batching; UI must virtualize"],
        ],
      },
      {
        type: "p",
        text: "App data is not framework overhead. A 50,000-row product list occupies whatever the Product objects occupy. The framework is responsible for PropertyChanged allocations, CollectionChanged fan-out, whether popped ViewModels are collectable, and whether messengers and commands pin graphs.",
      },
      {
        type: "ul",
        items: [
          "ViewModel never holds Page. Lifecycle is a host behavior that unsubscribes on Unloaded.",
          "MessageHub default subscribe is weak. The handler must use the recipient argument.",
          "Commands are instance fields of the ViewModel and die with it. CanExecuteChanged is a weak event so a popped Button does not stay pinned.",
          "Dispose cancels in-flight AsyncModelCommand work.",
          "SetProperty equality-exits without allocating a new PropertyChangedEventArgs. PropertyChanged hops to IMainThread when a dispatcher is present.",
        ],
      },
      {
        type: "p",
        text: "Host-process measurements (2026-08-31, .NET 10 on macOS, not device RSS): unchanged SetProperty ≈ 5 ns; changed SetProperty ≈ 19 ns with cached EventArgs; AddRange of 50,000 items raises one CollectionChanged and about 525 KB for the int list backing store, not 50,000 EventArgs. Phase 10 ships ILLink roots and contract tests. Hardware RSS and a production post-mortem stay documented as manual reports — they are not catalog CI.",
      },
      {
        type: "code",
        code: `dotnet test tests/Plugin.Maui.MVVMExpress.Core.Tests
dotnet run --project benchmarks/Plugin.Maui.MVVMExpress.Benchmarks -c Release -- --quick`,
      },
    ],
  },
  {
    id: "constraints",
    title: "Threading, AOT, and security",
    blocks: [
      {
        type: "ul",
        items: [
          "ObservableModel.SetProperty is not thread-safe. Property, command, and navigation notifications hop to IMainThread when MarshalNotifications is true (default).",
          "Do not ConfigureAwait(false) then new Page() or Shell.GoToAsync. Navigators hop first; NavigationThread.EnsurePageFactoryOnMainThread throws if they do not.",
          "Bind Button.Command to AsyncModelCommand only on 0.6.0-preview+. 0.5.0 raised CanExecuteChanged off the UI thread after ConfigureAwait(false).",
          "ICommand.Execute (async void) never throws. Failures go to IErrorSink / IDialogs. ExecuteAsync still rethrows.",
          "AsyncState updates are compare-exchange; PropertyChanged is marshalled when a dispatcher is present.",
          "INavigator is serialized per window. Concurrent navigations queue or fail as Outcome.",
          "Library pipeline code uses ConfigureAwait(false) except where the next step must run on the UI context.",
          "Typed NavigateToAsync<TViewModel>() is the AOT path. UseMvvmExpress applies generated [Route] / [RegisterView] / [RequiresAuth] via a ModuleInitializer. Convention scan of *Page / *ViewModel is not a supported 1.3 path — MVVME010 is a DEBUG error. Handwritten Map remains an escape hatch.",
          "Call InitializeComponent() on App before resolving AppShell / pages (App(IServiceProvider) + CreateWindow).",
          "ViewModels do not store secrets. Tokens belong in Plugin.Maui.SecureSession / SecureStoragePlus.",
          "Authorization attributes only consult IAuthState supplied by the app.",
        ],
      },
    ],
  },
  {
    id: "not-public",
    title: "Explicitly not public",
    blocks: [
      {
        type: "ul",
        items: [
          "Prism INavigationService, IDialogService, INavigationParameters.",
          "CommunityToolkit ObservableObject, RelayCommand, [ObservableProperty], IMessenger (use Compatibility CommunityToolkitMessageHub to adapt).",
          "ReactiveUI ReactiveObject, ReactiveCommand, WhenAnyValue.",
          "A static MVVMExpress.Current in Core.",
          "Types that reference Page or Shell inside Core.",
        ],
      },
    ],
  },
  {
    id: "compose",
    title: "Compose MauiEssentials",
    blocks: [
      {
        type: "p",
        text: "Default host implementations may wrap MAUI Essentials. Production apps should swap the abstractions. These are Niladri Padhy / MauiEssentials / Nuvyntra Labs packages. Usual alternatives: MAUI Connectivity, CommunityToolkit.Maui, Polly, SecureStorage.",
      },
      {
        type: "table",
        headers: ["Abstraction", "Suggested adapter", "Usual alternative"],
        rows: [
          ["IConnectivityProbe", "Plugin.Maui.NetworkMonitor", "MAUI Connectivity"],
          ["ICache", "Plugin.Maui.ApiCache", "Memory / HttpClient cache"],
          ["Offline writes", "Plugin.Maui.OfflineSync", "App-owned SQLite"],
          ["IAuthState", "UseSecureSessionAuth() → Plugin.Maui.SecureSession", "MAUI SecureStorage"],
          ["IFeatureSwitch", "Plugin.Maui.FeatureFlags", "Remote config SDK"],
          ["IPermissionGate", "Plugin.Maui.PermissionFlow", "MAUI Permissions"],
          ["ICachedFetcher", "Plugin.Maui.ApiCache", "HttpClient + MemoryCache"],
          ["Deep-link mapping", "UseDeepLinks() → Plugin.Maui.DeepLinks", "MAUI App Links"],
          ["XAML Validation.For", "Plugin.Maui.FormValidation", "Behaviors / Toolkit"],
        ],
      },
    ],
  },
];

export const integrationSections: DocSection[] = [
  {
    id: "scaffold",
    title: "Scaffold an app",
    blocks: [
      {
        type: "callout",
        title: "1.3.1 project template",
        text: "Current packages are 1.3.1 and add .NET 11 targets. Install without --prerelease. Phases 8–10 are additive on the 1.0 SemVer lock: public 1.x APIs stay source-compatible; breaking changes wait for 2.0.0. Scaffold with Plugin.Maui.MVVMExpress.Templates, the VS Code or Visual Studio Marketplace listing, or add packages to an existing MAUI app. Generated [RegisterView] / [Route] maps pages from UseMvvmExpress — Map is optional.",
      },
      {
        type: "link",
        note: "Visual Studio Code:",
        label: "MVVMExpress on the Marketplace",
        href: vscodeMarketplaceSearch,
      },
      {
        type: "link",
        note: "Visual Studio 2022+:",
        label: "MVVMExpress on the Marketplace",
        href: visualStudioMarketplaceSearch,
      },
      {
        type: "code",
        code: `dotnet new install Plugin.Maui.MVVMExpress.Templates
dotnet new mvvmexpress -n MyApp
cd MyApp
dotnet test MyApp.Tests`,
      },
      {
        type: "p",
        text: "The template is a NavigationPage host that starts on MainPage / MainPageViewModel ([Notify] + IncrementCommand), with IGreetingService registered by AddMain(), plus login → replace-root, one list, one form, and a net11.0 test project. Demo sign-in: demo@mvvmexpress.dev / secret. Production tokens: Plugin.Maui.SecureSession.",
      },
      {
        type: "code",
        code: `dotnet new mvvmexpress-page -n Catalog --namespace MyApp`,
      },
      {
        type: "p",
        text: "Then map the route and call services.AddCatalog() in MauiProgram. Move the ViewModel and service into MyApp.Core if you keep that split.",
      },
      {
        type: "link",
        note: "Template pack on GitHub Packages:",
        label: "Plugin.Maui.MVVMExpress.Templates",
        href: "https://github.com/nuvyntralabs/Plugin.Maui.MVVMExpress/pkgs/nuget/Plugin.Maui.MVVMExpress.Templates",
      },
      {
        type: "link",
        note: "Template pack on nuget.org:",
        label: "Plugin.Maui.MVVMExpress.Templates",
        href: "https://www.nuget.org/packages/Plugin.Maui.MVVMExpress.Templates",
      },
    ],
  },
  {
    id: "install",
    title: "Install into an existing app",
    blocks: [
      {
        type: "link",
        note: "Clone the 15-minute path:",
        label: "samples/Playground",
        href: "https://github.com/nuvyntralabs/Plugin.Maui.MVVMExpress/tree/main/samples/Playground",
      },
      {
        type: "link",
        note: "All in-repo samples:",
        label: "samples/",
        href: "https://github.com/nuvyntralabs/Plugin.Maui.MVVMExpress/tree/main/samples",
      },
      {
        type: "code",
        code: `git clone https://github.com/nuvyntralabs/Plugin.Maui.MVVMExpress.git`,
      },
      {
        type: "code",
        code: `dotnet add package Plugin.Maui.MVVMExpress.Core
dotnet add package Plugin.Maui.MVVMExpress`,
      },
      {
        type: "link",
        note: "Plugin.Maui.* restores from GitHub Packages. Add the org feed first:",
        label: "Use nuvyntralabs GitHub Packages from a C# project",
        href: "/getting-started/github-packages/",
      },
      {
        type: "p",
        text: "Add Navigation, Dialogs, Validation, Pagination, Reactive, SourceGenerators, Compatibility, and Testing only when the app uses those surfaces.",
      },
      {
        type: "code",
        code: `dotnet add package Plugin.Maui.MVVMExpress.Navigation
dotnet add package Plugin.Maui.MVVMExpress.Dialogs
dotnet add package Plugin.Maui.MVVMExpress.Validation
dotnet add package Plugin.Maui.MVVMExpress.Pagination
dotnet add package Plugin.Maui.MVVMExpress.Reactive
dotnet add package Plugin.Maui.MVVMExpress.SourceGenerators
dotnet add package Plugin.Maui.MVVMExpress.Testing`,
      },
    ],
  },
  {
    id: "register",
    title: "Register the host",
    blocks: [
      {
        type: "p",
        text: "Shared libraries and tests call AddMvvmExpress. A MAUI app calls UseMvvmExpress, which registers Core services, replaces IMainThread with MauiMainThread, marshals command/property notifications, and auto-attaches ViewModelLifecycleBehavior.",
      },
      {
        type: "code",
        code: `using Plugin.Maui.MVVMExpress.Hosting;
using Plugin.Maui.MVVMExpress.Navigation;
using Plugin.Maui.MVVMExpress.Dialogs;

public static class MauiProgram
{
    public static MauiApp CreateMauiApp()
    {
        var builder = MauiApp.CreateBuilder();
        builder
            .UseMauiApp<App>()
            .UseMvvmExpress(o => o
                .UseNavigationPage()
                .UseDialogs()
                .UseAuth<LoginViewModel>());

        return builder.Build();
    }
}`,
      },
      {
        type: "code",
        code: `// net11.0 tests / shared ViewModel projects
services.AddMvvmExpress();
services.AddAuth<LoginViewModel>();`,
      },
      {
        type: "p",
        text: "UseNavigationPage is the login → replace-root → push host. UseShell is an equal host for flyout / tabs / // absolute routes. Do not register both unless you really have two hosts. UseDialogs replaces NullDialogs with MauiDialogs and MauiNotifier. UseAuth<TChallenge>() wraps GuardedNavigator — UseSecureSessionAuth() is the production adapter (fail closed). Generated [Route] / [RegisterView] / [RequiresAuth] apply from UseMvvmExpress via a ModuleInitializer, so getting started does not need Map or AddGeneratedViewModels(). AddModule<T>() registers a feature assembly. Call InitializeComponent() on App before resolving pages.",
      },
      {
        type: "table",
        headers: ["Choose", "When"],
        rows: [
          [
            "UseNavigationPage + ResetAsync / ReplaceRootAsync",
            "Login → home, chat host, or any app that must drop the back-stack so Back cannot return to login. Replaces window.Page with a NavigationPage.",
          ],
          [
            "UseShell",
            "Flyout / tab catalog, existing Shell routes, or //home as a root ShellContent (AuthApp). Equal host to NavigationPage — flyout, tabs, and // absolute routes are tested at the same depth as ResetAsync. ResetAsync only works when the destination is a root ShellContent.",
          ],
          [
            "Do not register both",
            "Unless you really have two hosts (two windows). One INavigator per IWindowContext.",
          ],
        ],
      },
    ],
  },
  {
    id: "first-screen",
    title: "First screen",
    blocks: [
      {
        type: "p",
        text: "dotnet new mvvmexpress already ships this first screen. After UseMvvmExpress above, a first page is a partial ViewModel, [Notify], [AsyncModelCommand], and a XAML bind. The command token is the ViewModel token — Dispose cancels ViewModelCancellationToken. Do not mash MauiProgram, the ViewModel, and the page into one file. Playground remains the cloneable 15-minute path in the product repo.",
      },
      {
        type: "code",
        code: `public partial class HomeViewModel : PageViewModel
{
    [Notify] private int _count;

    [AsyncModelCommand]
    private async Task IncrementAsync(CancellationToken cancellationToken)
    {
        await Task.Delay(80, cancellationToken);
        Count++;
    }
}`,
      },
      {
        type: "code",
        code: `<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:vm="clr-namespace:MyApp"
             x:Class="MyApp.HomePage"
             x:DataType="vm:HomeViewModel">
    <VerticalStackLayout Padding="24">
        <Label Text="{Binding Count}" />
        <Button Text="Increment" Command="{Binding IncrementCommand}" />
    </VerticalStackLayout>
</ContentPage>`,
      },
      {
        type: "p",
        text: "Add Plugin.Maui.MVVMExpress.SourceGenerators with PrivateAssets=all. Types must be partial. Hand-written SetProperty stays valid — the next section shows that path with AsyncState.",
      },
    ],
  },
  {
    id: "viewmodel",
    title: "First ViewModel",
    blocks: [
      {
        type: "p",
        text: "Inherit ViewModel. Bind AsyncState to the page — or use AsyncStateView / BusyOverlayBehavior in the host package. Put work on AsyncModelCommand so IsRunning, Cancel, and the ViewModel token stay aligned. Bind Button.Command to AsyncModelCommand on 0.6.0+ (UI-thread marshal + weak CanExecuteChanged). Do not call Page.DisplayAlert or Shell.Current from the ViewModel.",
      },
      {
        type: "code",
        code: `using Plugin.Maui.MVVMExpress.ComponentModel;
using Plugin.Maui.MVVMExpress.Input;
using Plugin.Maui.MVVMExpress.State;

public sealed class HomeViewModel : ViewModel
{
    public AsyncState<IReadOnlyList<Product>> Products { get; } = new();

    public AsyncModelCommand RefreshCommand { get; }

    public HomeViewModel(ICatalog catalog)
    {
        RefreshCommand = new AsyncModelCommand(
            ct => Products.LoadAsync(token => catalog.ListAsync(token), ct));
    }

    protected override void Dispose(bool disposing)
    {
        if (disposing)
        {
            RefreshCommand.Cancel();
        }

        base.Dispose(disposing);
    }
}`,
      },
      {
        type: "p",
        text: "Dispose cancels ViewModelCancellationToken. The token remains readable after dispose. Page XAML binds ItemsSource to Products.Data and IsRefreshing to Products.IsRefreshing (or RefreshCommand.IsRunning).",
      },
    ],
  },
  {
    id: "commands",
    title: "Commands",
    blocks: [
      {
        type: "ul",
        items: [
          "ModelCommand / ModelCommand<T> — sync; weak CanExecuteChanged.",
          "AsyncModelCommand / AsyncModelCommand<T> — async, IsRunning, Cancel, ExecuteAsync; weak CanExecuteChanged.",
          "ICommand.Execute never throws. Failures go to IErrorSink / IDialogs. ExecuteAsync still rethrows.",
          "AsyncCommandOptions: timeout, retry, Debounce, Throttle, ConcurrencyMode (Prevent, CancelPrevious, Queue, Allow, Replace).",
        ],
      },
      {
        type: "code",
        code: `SaveCommand = new AsyncModelCommand(
    SaveAsync,
    () => CanSave,
    new AsyncCommandOptions
    {
        Concurrency = ConcurrencyMode.Prevent,
        Timeout = TimeSpan.FromSeconds(15),
        RetryCount = 2,
        RetryDelay = TimeSpan.FromSeconds(1),
    });`,
      },
    ],
  },
  {
    id: "collections",
    title: "Collections (mid and large lists)",
    blocks: [
      {
        type: "p",
        text: "Do not Add in a loop for mid or large lists. AddRange raises one CollectionChanged Reset. Large lists must also virtualize in CollectionView — the framework will not pretend 100,000 realized cells are fine.",
      },
      {
        type: "code",
        code: `var items = new ObservableRangeCollection<Product>();
items.AddRange(page);      // one CollectionChanged Reset
items.ReplaceRange(next);`,
      },
    ],
  },
  {
    id: "messaging",
    title: "Messaging",
    blocks: [
      {
        type: "p",
        text: "The handler must use the recipient argument so a weak subscribe does not pin the ViewModel. Do not write (msg) => this.Refresh() — that captures this and defeats the weak table.",
      },
      {
        type: "code",
        code: `hub.Subscribe<HomeViewModel, CartChanged>(
    this,
    static (vm, _) => vm.Refresh(),
    weak: true);`,
      },
    ],
  },
  {
    id: "navigation",
    title: "Shell and page navigation",
    blocks: [
      {
        type: "p",
        text: "Add Plugin.Maui.MVVMExpress.Navigation. Chat-style and login → home apps call UseNavigationPage(). Catalog / flyout apps can still call UseShell(). Both hosts hop to IMainThread before constructing a Page. Typed args use a record and IAcceptNavArgs<T>.Accept. URI / dictionary args use IAcceptNavQuery. The host table is under Register the host.",
      },
      {
        type: "code",
        code: `public sealed record ProductDetailsArgs(int ProductId);

public sealed class ProductDetailsViewModel : PageViewModel,
    IAcceptNavArgs<ProductDetailsArgs>, IAcceptNavQuery
{
    private int _productId;

    public void Accept(ProductDetailsArgs args) => _productId = args.ProductId;

    public void Accept(IReadOnlyDictionary<string, object> query)
    {
        if (query.TryGetValue(nameof(ProductDetailsArgs.ProductId), out var raw)
            && int.TryParse(Convert.ToString(raw), out var id))
        {
            _productId = id;
        }
    }
}

// typed
await Navigator.NavigateToAsync<ProductDetailsViewModel, ProductDetailsArgs>(
    new ProductDetailsArgs(product.Id), ct);

// URI + dictionary query
await Navigator.NavigateToAsync(
    "details",
    new Dictionary<string, object> { ["ProductId"] = product.Id },
    cancellationToken: ct);`,
      },
      {
        type: "p",
        text: "UseNavigationPage registers MauiPageNavigator as INavigator / IPageNavigator. ResetAsync / ReplaceRootAsync replace window.Page with a NavigationPage after login. Register one navigator per IWindowContext with WindowNavigatorRegistry.",
      },
      {
        type: "code",
        code: `builder.UseMvvmExpress(o => o
    .UseNavigationPage((nav, _) => nav
        .Map<LoginViewModel, LoginPage>("login")
        .Map<ChatHostViewModel, ChatHostPage>("chats")
        .Map<ChatThreadViewModel, ChatThreadPage>("thread"))
    .UseDialogs()
    .UseAuth<LoginViewModel>());

await Navigator.ResetAsync<ChatHostViewModel>(); // replace-root after login
await Navigator.NavigateToAsync<ChatThreadViewModel, ChatNavArgs>(new(id));

if (pages.CanGoBack)
    await pages.GoBackAsync();
await pages.PopToRootAsync();
await pages.ReplaceRootAsync<ChatHostViewModel>();`,
      },
    ],
  },
  {
    id: "dialogs",
    title: "Dialogs",
    blocks: [
      {
        type: "p",
        text: "Add Plugin.Maui.MVVMExpress.Dialogs and call UseDialogs() on UseMvvmExpress. Inject IDialogs for alerts/confirm and INotifier for toast. MauiDialogs hops to IMainThread like MauiNotifier. MauiToastPresenter draws on Window.AddOverlay — it never wraps or replaces Page.Content, so ResetAsync cannot restore a stale tree. Tests use FakeDialogs (it implements both). Inject IToastPresenter to record toasts without a window.",
      },
      {
        type: "code",
        code: `public sealed class ProductEditViewModel : PageViewModel
{
    public ProductEditViewModel(IDialogs dialogs, INotifier notifier)
    {
        /* store dialogs + notifier */
    }

    public async Task DeleteAsync(CancellationToken cancellationToken)
    {
        var ok = await Dialogs!.ConfirmAsync(
            "Delete product",
            "This cannot be undone.",
            accept: "Delete",
            cancel: "Cancel",
            cancellationToken);

        if (!ok)
        {
            return;
        }

        await _catalog.DeleteAsync(_productId, cancellationToken);
        await Notifier.ToastAsync("Deleted", cancellationToken: cancellationToken);
    }
}`,
      },
    ],
  },
  {
    id: "validation",
    title: "Validation",
    blocks: [
      {
        type: "p",
        text: "Plugin.Maui.MVVMExpress.Validation ships DataAnnotations plus IValidator and MustMatchAttribute. The package includes ILLink.Descriptors.xml that roots Required, MinLength, MaxLength, StringLength, Range, RegularExpression, EmailAddress, Compare, and MustMatch. Custom attributes need an app-level descriptor. FluentValidation is an adapter the app may add. XAML Validation.For remains Plugin.Maui.FormValidation.",
      },
      {
        type: "code",
        code: `public sealed class ProductDraft
{
    [Required, StringLength(80)]
    public string Name { get; set; } = "";

    [Range(0.01, 1_000_000)]
    public decimal Price { get; set; }
}

var summary = await validator.ValidateAsync(draft, cancellationToken);
if (!summary.IsValid)
{
    return Outcome.Failure("validation", summary.Messages[0].Message);
}`,
      },
    ],
  },
  {
    id: "forms",
    title: "Forms, dirty guard, undo",
    blocks: [
      {
        type: "p",
        text: "FormViewModel lives in Core and does not reference MAUI. Field(name, value) creates a FormField<T>. Bind(field, propertyName, notifyCanExecute) wires the public property and CanExecute — do not write a manual PropertyChanged wrapper. Bind FormField.Error / HasError. When IDialogs is registered, leaving a dirty form confirms “Discard changes?”. Tests set DirtyNavigation = DirtyNavigationMode.SilentBlock. SubmitAsync(work) calls MarkClean() on success. Use [MustMatch(nameof(Password))] or MustMatch(password, confirm).",
      },
      {
        type: "code",
        code: `public sealed class ProductEditViewModel : FormViewModel
{
    private readonly FormField<string> _name;

    public ProductEditViewModel()
    {
        _name = Field("Name", "");
        Bind(_name, nameof(Name), () => SaveCommand.NotifyCanExecuteChanged());
    }

    public string Name
    {
        get => _name.Value ?? "";
        set => _name.Value = value;
    }

    private Task<Outcome> SaveAsync(CancellationToken ct) =>
        SubmitAsync(token => _catalog.SaveAsync(Name, token), cancellationToken: ct);
}`,
      },
    ],
  },
  {
    id: "reactive",
    title: "Reactive derived state",
    blocks: [
      {
        type: "p",
        text: "Plugin.Maui.MVVMExpress.Reactive does not take System.Reactive. Core stays Rx-free. CombineLatest derives a value from two properties; dispose the observable with the ViewModel. Search debounce remains SearchQuery in Pagination.",
      },
      {
        type: "code",
        code: `using Plugin.Maui.MVVMExpress.Reactive;

_fullName = PropertyObservable.CombineLatest(
    PropertyObservable.Observe(this, nameof(First), () => First ?? ""),
    PropertyObservable.Observe(this, nameof(Last), () => Last ?? ""),
    static (first, last) => $"{first} {last}".Trim());

_fullName.Subscribe(_ => Notify(nameof(FullName)));`,
      },
    ],
  },
  {
    id: "generators",
    title: "Source generators",
    blocks: [
      {
        type: "p",
        text: "Add Plugin.Maui.MVVMExpress.SourceGenerators with PrivateAssets=all. Attributes live in Core. Types must be partial. UseMvvmExpress applies generated [Route] / [RegisterView] / [RequiresAuth] via a ModuleInitializer, so UseNavigationPage() / UseShell() without a Map callback is enough. You can still call services.AddGeneratedViewModels() or Map explicitly. [NotifyDependsOn] wires computed properties without the Reactive package. Hand-written SetProperty and Map<TViewModel> remain escape hatches.",
      },
      {
        type: "code",
        code: `[RegisterViewModel]
[RegisterView(typeof(GeneratedCatalogPage))]
[Route("generated")]
[RequiresAuth]
public partial class GeneratedCatalogViewModel : ViewModel
{
    [Notify]
    [NotifyAlso(nameof(Label))]
    private string _query = "";

    [Notify]
    [PersistState]
    private string _draft = "";

    [NotifyDependsOn(nameof(Query))]
    public string Label => $"Q: {Query}";

    [ModelCommand]
    private void Clear() => Query = "";
}

builder.UseMvvmExpress(o => o.UseNavigationPage().UseDialogs());
// generated maps apply — Map / AddGeneratedViewModels() stay optional`,
      },
    ],
  },
  {
    id: "pagination",
    title: "Pagination and search",
    blocks: [
      {
        type: "p",
        text: "PagedCollection<T> / DelegatePagedCollection<T> own load-more, refresh, and retry — not a live chat inbox. SnapshotCollection<T> loads once in InitializeAsync; later LoadAsync calls are no-ops unless force is true. After appear, mutate with AddLocal / Insert. CollectionBind.AsyncFetch is the blessed RemainingItemsThreshold path when the fetch is async. Do not pair DelegatePagedCollection with CollectionView RemainingItemsThreshold when the fetch is sync (MVVME013). SearchQuery.Text binds to Entry or MvvmSearch; filter from CommittedText after debounce. Android SearchBar is not required.",
      },
      {
        type: "code",
        code: `public sealed class InboxViewModel : ViewModel
{
    public SnapshotCollection<Conversation> Inbox { get; }
    public SearchQuery Search { get; } = new();

    public InboxViewModel(IInbox catalog)
    {
        Inbox = new SnapshotCollection<Conversation>(
            ct => catalog.ListAsync(Search.CommittedText, ct));
    }

    protected override Task InitializeAsync(CancellationToken cancellationToken) =>
        Inbox.LoadAsync(cancellationToken: cancellationToken);
}

// catalog paging (not a live inbox)
await Products.RefreshAsync(ct);
await Products.LoadMoreAsync(ct);`,
      },
    ],
  },
  {
    id: "chat-host",
    title: "Chat-style host",
    blocks: [
      {
        type: "p",
        text: "A WhatsApp-style app is one persistent screen, in-place tabs, a filterable inbox, and a thread on a NavigationPage stack. That is not a Shell + PagedCollection + appear/refresh app. Bind SectionHostView to SelectCommand and CurrentKey — do not write visibility flippers in code-behind. Auth and forms stay on FormViewModel / IAuthState / UseAuth.",
      },
      {
        type: "link",
        note: "Reference app:",
        label: "WhatsApp clone using MVVMExpress Framework",
        href: "https://github.com/nuvyntralabs/WhatsAppUIClone",
      },
      {
        type: "code",
        code: `builder.UseMvvmExpress(o =>
{
    o.UseNavigationPage((nav, _) => nav
        .Map<LoginViewModel, LoginPage>("login")
        .Map<ChatHostViewModel, ChatHostPage>("chats")
        .Map<ChatThreadViewModel, ChatThreadPage>("thread"));
    o.UseDialogs();
    o.UseAuth<LoginViewModel>();
});

await Navigator.ResetAsync<ChatHostViewModel>();
await Navigator.NavigateToAsync<ChatThreadViewModel, ChatNavArgs>(new(id));`,
      },
      {
        type: "code",
        code: `public sealed class ChatHostViewModel : SectionHostViewModel
{
    public ChatHostViewModel()
    {
        Inbox = Add("chats", new ChatInboxViewModel(seed));
        Add("updates", new ChatInboxViewModel([]));
    }

    public ChatInboxViewModel Inbox { get; }
}

// Bind SectionHostView to SelectCommand and CurrentKey.
// Hub handlers: CoalescingDispatcher (marshal + coalesce).`,
      },
    ],
  },
  {
    id: "auth-offline",
    title: "Auth and offline adapters",
    blocks: [
      {
        type: "p",
        text: "In-memory IAuthState, IAccountService, ICache, ICachedFetcher, and IConnectivityProbe exist for samples and tests. IAuthState exposes Email, DisplayName, and Changed. Production apps call UseSecureSessionAuth() (Plugin.Maui.SecureSession) or adapt the sibling themselves. Missing adapter throws — it is never a silent no-op. GuardedNavigator remains the implementation; UseAuth is the getting-started API.",
      },
      {
        type: "code",
        code: `// Auth — UseAuth wraps GuardedNavigator. UseSecureSessionAuth is the production adapter.
builder.UseMvvmExpress(o => o
    .UseNavigationPage()
    .UseDialogs()
    .UseAuth<AuthLoginViewModel>()
    .UseSecureSessionAuth()
    .UseDeepLinks());

// Or adapt IAuthState yourself:
// services.AddSingleton<IAuthState>(sp =>
//     new SecureSessionAuthState(sp.GetRequiredService<ISecureSession>()));

await Navigator.ResetAsync<AuthHomeViewModel>();  // after sign-in
await Navigator.ResetAsync<AuthLoginViewModel>(); // after sign-out

// Cache-first catalog — adapt Plugin.Maui.ApiCache
var cached = await cache.GetAsync<IReadOnlyList<Product>>("catalog", ct);
if (cached is not null && !probe.IsOnline)
{
    return Outcome<IReadOnlyList<Product>>.Success(cached);
}`,
      },
      {
        type: "p",
        text: "IConnectivityProbe should wrap Plugin.Maui.NetworkMonitor when the app must distinguish validated internet from a captive portal. Do not treat MAUI Connectivity.NetworkAccess as “online enough to sync.”",
      },
    ],
  },
  {
    id: "testing",
    title: "Testing",
    blocks: [
      {
        type: "p",
        text: "Plugin.Maui.MVVMExpress.Testing is net11.0. ViewModels in the sample host live in a shared net11.0 project so they can be tested without MAUI. FakeNavigator is InMemoryNavigator — assert Current, Stack, and CanGoBack. LeakProbe.Track returns a WeakReference; IsCollected takes that reference, not a Func. Drop the strong reference before the assert (the leak snippet uses the first-screen HomeViewModel). AppearAsync / DisappearAsync drive lifecycle without a page. Button + popped-page collection is a Core test scenario (weak CanExecuteChanged), not a LeakProbe Button API. ScopedNavigator covers page-scope push/pop GC.",
      },
      {
        type: "code",
        code: `public sealed class ProductListViewModel : PageViewModel
{
    public ProductListViewModel(INavigator navigator)
        : base(navigator)
    {
    }

    public Task OpenDetailsAsync(int id, CancellationToken cancellationToken) =>
        Navigator!.NavigateToAsync<ProductDetailsViewModel, ProductDetailsArgs>(
            new ProductDetailsArgs(id), cancellationToken);
}

[Fact]
public async Task OpenDetails_pushes_details()
{
    var navigator = new FakeNavigator()
        .Map<ProductDetailsViewModel>("details");
    var vm = new ProductListViewModel(navigator);

    await vm.AppearAsync();
    await vm.OpenDetailsAsync(42);

    Assert.Equal(typeof(ProductDetailsViewModel), navigator.Current);
    Assert.True(navigator.CanGoBack);
}`,
      },
      {
        type: "code",
        code: `[Fact]
public void Dispose_makes_the_viewmodel_collectable()
{
    Assert.True(LeakProbe.IsCollected(CreateAndDispose()));
}

static WeakReference CreateAndDispose()
{
    var vm = new HomeViewModel();
    var leak = LeakProbe.Track(vm);
    vm.Dispose();
    return leak;
}`,
      },
      {
        type: "code",
        code: `dotnet test tests/Plugin.Maui.MVVMExpress.Core.Tests
dotnet test tests/Plugin.Maui.MVVMExpress.Samples.Tests`,
      },
    ],
  },
  {
    id: "samples",
    title: "Sample map",
    blocks: [
      {
        type: "p",
        text: "There is no separate MVVMExpress.SampleApp repository. New apps start with dotnet new mvvmexpress. Samples still ship in the product repo. The 15-minute path is Playground (command, navigation, dialog, form, auth, list). First-run login is AuthApp: sign in → home, plus register and forgot password (demo@mvvmexpress.dev / secret). AuthApp uses UseMvvmExpress(o => o.UseShell().UseDialogs().UseAuth<AuthLoginViewModel>()), ResetAsync replace-root, [RequiresAuth], and FormViewModel dirty confirm. The flyout catalog still lives in Plugin.Maui.MVVMExpress.Sample.",
      },
      {
        type: "link",
        note: "Clone and run:",
        label: "samples/Playground",
        href: "https://github.com/nuvyntralabs/Plugin.Maui.MVVMExpress/tree/main/samples/Playground",
      },
      {
        type: "link",
        note: "In-repo sample map:",
        label: "samples/",
        href: "https://github.com/nuvyntralabs/Plugin.Maui.MVVMExpress/tree/main/samples",
      },
      {
        type: "link",
        note: "Standalone reference app:",
        label: "WhatsApp clone using MVVMExpress Framework",
        href: "https://github.com/nuvyntralabs/WhatsAppUIClone",
      },
      {
        type: "table",
        headers: ["Sample", "ViewModels", "What it integrates"],
        rows: [
          ["Basic", "CounterViewModel", "ViewModel, SetProperty, NotifyDependsOn, ModelCommand"],
          ["CRUD", "ProductList / ProductEdit", "FormViewModel dirty / undo / redo, AsyncState, IValidator"],
          ["Navigation", "Home / ProductDetails / ScopedCatalog", "PageViewModel, INavigator, IAcceptNavArgs<T>, IAcceptNavQuery, INotifier toast, IViewModelScopeFactory"],
          ["Page stack", "PageStack / PageStackItem", "IPageNavigator, URI query, Stack / CanGoBack / PopToRoot / Replace / Reset"],
          ["Auth (flyout)", "Login / SecureHome", "IAuthState, GuardedNavigator — push secure; adapt SecureSession"],
          ["dotnet new mvvmexpress", "MainPage / Login / list / form", "Scaffolded host: bindings, IGreetingService, replace-root, tests"],
          ["Playground", "Home / Details / Edit / Login", "15-minute path: UseAuth, command, nav, dialog, form, list"],
          ["AuthApp", "AuthLogin / AuthHome / Register / Forgot", "UseAuth<AuthLoginViewModel>, ResetAsync replace-root, MustMatch, dirty confirm"],
          ["Offline", "OfflineCatalogViewModel", "ICachedFetcher + FetchPolicy — adapt ApiCache / OfflineSync"],
          ["Pagination", "PagedProductViewModel", "DelegatePagedCollection load-more + refresh (not a live inbox)"],
          ["Chat host", "ChatHost / ChatInbox", "SectionHostViewModel, SnapshotCollection, SearchQuery.CommittedText, CoalescingDispatcher"],
          ["WhatsApp clone", "WhatsAppUIClone", "Standalone reference app: SectionHost, SnapshotCollection, NavigationPage"],
          ["Reactive", "SearchViewModel", "SearchQuery debounce + PropertyObservable.CombineLatest"],
          ["Enterprise", "EnterpriseShell / CatalogStatus", "Child composition, IFeatureSwitch, hub, busy, probe, auth gate"],
          ["Generated", "GeneratedCatalogViewModel", "[Notify], [NotifyDependsOn], [ModelCommand], [PersistState], [RegisterView], [Route], [RequiresAuth]"],
          ["Modules", "CatalogModule", "IModule / AddModule<T>() registers routes and services"],
          ["Escape hatch", "ManualCounterViewModel", "Hand-written SetProperty — still valid"],
        ],
      },
    ],
  },
  {
    id: "pitfalls",
    title: "Pitfalls",
    blocks: [
      {
        type: "ul",
        items: [
          "Do not call Page.DisplayAlert or Shell.Current from a ViewModel. Use IDialogs and INavigator.",
          "Do not Add in a loop for mid or large lists. Use AddRange / ReplaceRange.",
          "Do not capture this in a MessageHub handler. Use the recipient argument.",
          "Do not bind a non-virtualized StackLayout to thousands of rows. Pagination + CollectionView virtualization are required at mid/large scale.",
          "Do not store tokens on the ViewModel. Use Plugin.Maui.SecureSession.",
          "Do not treat MAUI Connectivity as validated internet. Adapt Plugin.Maui.NetworkMonitor.",
          "Do not enable convention View/ViewModel scanning. 1.3 registration is generators + ModuleInitializer. MVVME010 is a DEBUG error. Handwritten Map remains valid.",
          "Do not inject AppShell into App before InitializeComponent(). Resolve the shell in CreateWindow from IServiceProvider.",
          "Do not reconstruct GuardedNavigator after UseNavigationPage / UseShell. Call UseAuth<TChallenge>() and UseSecureSessionAuth() (or register IAuthState).",
          "Do not bind Button.Command to AsyncModelCommand on 0.5.0-preview. Use 0.6.0+ for UI-thread marshal and weak CanExecuteChanged.",
          "Do not ConfigureAwait(false) then new Page() or Shell.GoToAsync. Navigators hop to IMainThread first.",
          "Do not pair DelegatePagedCollection with CollectionView RemainingItemsThreshold when the fetch is sync. Use SnapshotCollection.",
          "Do not two-way bind SearchQuery to Android SearchBar. Bind Entry or MvvmSearch and filter from CommittedText.",
          "Do not RefreshAsync from OnAppearingAsync on a live inbox. Do not ReplaceRange a visible BindableLayout.",
          "Do not mix MAUI MainThread statics in ViewModels. IMainThread is the only marshal API.",
          "Hand-written SetProperty and Map<TViewModel> remain valid. Generators are an accelerator.",
        ],
      },
    ],
  },
];

export const relatedAdapters = [
  {
    name: "Plugin.Maui.NetworkMonitor",
    slug: "plugin-maui-network-monitor",
    why: "Validated internet versus captive portal for IConnectivityProbe.",
  },
  {
    name: "Plugin.Maui.HttpForge",
    slug: "plugin-maui-httpforge",
    why: "Source-generated typed REST client from ViewModels — compose with ApiResilience / ApiCache.",
  },
  {
    name: "Plugin.Maui.ApiCache",
    slug: "plugin-maui-api-cache",
    why: "HTTP GET CacheFirst / SWR behind ICache.",
  },
  {
    name: "Plugin.Maui.LocalStore",
    slug: "plugin-maui-local-store",
    why: "Room-style local CRUD — host picks SQLite, NuvexaDB, or another engine.",
  },
  {
    name: "Plugin.Maui.OfflineSync",
    slug: "plugin-maui-offline-sync",
    why: "Local writes and queued sync — not a database inside MVVMExpress.",
  },
  {
    name: "Plugin.Maui.SecureSession",
    slug: "plugin-maui-secure-session",
    why: "Tokens and 401 refresh for IAuthState / GuardedNavigator.",
  },
  {
    name: "Plugin.Maui.FormValidation",
    slug: "plugin-maui-form-validation",
    why: "XAML Validation.For next to IValidator.",
  },
  {
    name: "Plugin.Maui.FeatureFlags",
    slug: "plugin-maui-feature-flags",
    why: "IFeatureSwitch adapter for rollouts.",
  },
  {
    name: "Plugin.Maui.DeepLinks",
    slug: "plugin-maui-deep-links",
    why: "App Links / Universal Links into INavigator route + query.",
  },
  {
    name: "Plugin.Maui.PermissionFlow",
    slug: "plugin-maui-permission-flow",
    why: "IPermissionGate adapter for permission UX.",
  },
  {
    name: "Plugin.Maui.Diagnostics",
    slug: "plugin-maui-diagnostics",
    why: "ANR / crash breadcrumbs next to EnableDiagnostics in Debug.",
  },
  {
    name: "Plugin.Maui.LeakAnalyser",
    slug: "plugin-maui-leak-analyser",
    why: "Runtime visual-tree leak detection after pop — complementary to LeakProbe unit tests.",
  },
  {
    name: "Plugin.Maui.KeyboardManager",
    slug: "plugin-maui-keyboard-manager",
    why: "Keyboard pan / safe area / dismiss for chat composers.",
  },
] as const;
