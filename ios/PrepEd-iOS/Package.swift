// swift-tools-version: 6.1
import Foundation
import PackageDescription

var products: [Product] = [
    .library(name: "PrepEdCore", targets: ["PrepEdCore"])
]

var targets: [Target] = [
    .target(name: "PrepEdCore")
]

// Linux core-test jobs must not compile Apple frameworks. xtool cross-compiles
// the app from Linux/WSL, so expose the app product only when explicitly asked
// to build through xtool. macOS keeps the app product available by default.
#if os(Linux)
let includeAppProduct = ProcessInfo.processInfo.environment["PREPED_XTOOL_BUILD"] == "1"
#else
let includeAppProduct = true
#endif

if includeAppProduct {
    products.append(.library(name: "PrepEdApp", targets: ["PrepEdApp"]))
    targets.append(.target(name: "PrepEdApp", dependencies: ["PrepEdCore"]))
}

#if !os(Linux)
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
