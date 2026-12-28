// swift-tools-version: 6.1
import PackageDescription

var products: [Product] = [
    .library(name: "PrepEdCore", targets: ["PrepEdCore"])
]

var targets: [Target] = [
    .target(name: "PrepEdCore")
]

// SwiftUI, Security, and Combine are Apple-platform frameworks. Keep the
// portable core and its tests buildable on Linux without compiling the app UI.
#if !os(Linux)
products.append(.library(name: "PrepEdApp", targets: ["PrepEdApp"]))
targets.append(.target(name: "PrepEdApp", dependencies: ["PrepEdCore"]))
targets.append(.testTarget(
    name: "PrepEdAppTests",
    dependencies: ["PrepEdApp", "PrepEdCore"]
))
#endif

targets.append(
    .testTarget(name: "PrepEdCoreTests", dependencies: ["PrepEdCore"])
)

let package = Package(
    name: "PrepEdApp",
    platforms: [
        .iOS(.v17),
        .macOS(.v14)
    ],
    products: products,
    targets: targets
)
