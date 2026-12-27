// swift-tools-version: 6.1
import PackageDescription

let package = Package(
    name: "PrepEdApp",
    platforms: [.iOS(.v17), .macOS(.v14)],
    products: [
        .library(name: "PrepEdApp", targets: ["PrepEdApp"]),
        .library(name: "PrepEdCore", targets: ["PrepEdCore"])
    ],
    targets: [
        .target(name: "PrepEdCore", path: "Sources/PrepEdCore"),
        .target(
            name: "PrepEdApp",
            dependencies: ["PrepEdCore"],
            path: "Sources/PrepEdApp"
        ),
        .testTarget(
            name: "PrepEdCoreTests",
            dependencies: ["PrepEdCore"],
            path: "Tests/PrepEdCoreTests"
        )
    ]
)
