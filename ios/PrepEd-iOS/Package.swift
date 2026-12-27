// swift-tools-version: 6.2
import PackageDescription

let package = Package(
    name: "PrepEdApp",
    platforms: [.iOS(.v17), .macOS(.v14)],
    products: [
        .library(name: "PrepEdCore", targets: ["PrepEdCore"]),
        .executable(name: "PrepEdApp", targets: ["PrepEdApp"])
    ],
    targets: [
        .target(name: "PrepEdCore", path: "Sources/PrepEdCore"),
        .executableTarget(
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
