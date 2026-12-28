// swift-tools-version: 6.1
import PackageDescription

var products: [Product] = [
    .library(name: "PrepEdCore", targets: ["PrepEdCore"])
]

var targets: [Target] = [
    .target(name: "PrepEdCore")
]

// Keep the app product visible to xtool's Linux/WSL host so it can
// cross-compile the SwiftUI target for iOS. Linux core-test runs do not build
// this product; Apple-only framework and failure-injection tests stay gated.
products.append(.library(name: "PrepEdApp", targets: ["PrepEdApp"]))
targets.append(.target(name: "PrepEdApp", dependencies: ["PrepEdCore"]))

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
