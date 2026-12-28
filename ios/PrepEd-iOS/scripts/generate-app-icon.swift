import AppKit
import Foundation

let size = 1024
let output = URL(fileURLWithPath: CommandLine.arguments.dropFirst().first ?? "Resources/AppIcon.png")
let image = NSImage(size: NSSize(width: size, height: size))
image.lockFocus()
NSGraphicsContext.current?.imageInterpolation = .high

func color(_ red: CGFloat, _ green: CGFloat, _ blue: CGFloat) -> NSColor {
    NSColor(calibratedRed: red / 255, green: green / 255, blue: blue / 255, alpha: 1)
}
func polygon(_ points: [NSPoint], fill: NSColor) {
    let path = NSBezierPath()
    guard let first = points.first else { return }
    path.move(to: first)
    for point in points.dropFirst() { path.line(to: point) }
    path.close()
    fill.setFill()
    path.fill()
}
func line(_ points: [NSPoint], stroke: NSColor, width: CGFloat) {
    let path = NSBezierPath()
    guard let first = points.first else { return }
    path.move(to: first)
    for point in points.dropFirst() { path.line(to: point) }
    stroke.setStroke()
    path.lineWidth = width
    path.lineCapStyle = .round
    path.lineJoinStyle = .round
    path.stroke()
}

color(18, 30, 43).setFill()
NSBezierPath(rect: NSRect(x: 0, y: 0, width: size, height: size)).fill()
let panel = NSBezierPath(roundedRect: NSRect(x: 92, y: 92, width: 840, height: 840), xRadius: 180, yRadius: 180)
color(26, 57, 78).setFill()
panel.fill()
color(48, 105, 137).setStroke()
panel.lineWidth = 10
panel.stroke()

let ice = color(113, 205, 239)
let page = color(228, 245, 251)
let blue = color(166, 220, 241)
let ink = color(48, 105, 137)
polygon([
    NSPoint(x: 205, y: 694), NSPoint(x: 435, y: 634), NSPoint(x: 512, y: 579),
    NSPoint(x: 512, y: 279), NSPoint(x: 435, y: 334), NSPoint(x: 205, y: 404)
], fill: page)
polygon([
    NSPoint(x: 819, y: 694), NSPoint(x: 589, y: 634), NSPoint(x: 512, y: 579),
    NSPoint(x: 512, y: 279), NSPoint(x: 589, y: 334), NSPoint(x: 819, y: 404)
], fill: blue)
line([
    NSPoint(x: 205, y: 694), NSPoint(x: 435, y: 634), NSPoint(x: 512, y: 579),
    NSPoint(x: 589, y: 634), NSPoint(x: 819, y: 694)
], stroke: ice, width: 26)
line([
    NSPoint(x: 205, y: 694), NSPoint(x: 205, y: 404), NSPoint(x: 435, y: 334),
    NSPoint(x: 512, y: 279), NSPoint(x: 589, y: 334), NSPoint(x: 819, y: 404),
    NSPoint(x: 819, y: 694)
], stroke: ice, width: 26)
line([NSPoint(x: 512, y: 579), NSPoint(x: 512, y: 279)], stroke: ink, width: 18)
for (y, x1, x2) in [(554, 270, 425), (494, 270, 445), (434, 270, 445)] {
    line([NSPoint(x: x1, y: y), NSPoint(x: x2, y: y - 25)], stroke: ink, width: 12)
}
for (y, x1, x2) in [(554, 599, 754), (494, 579, 754), (434, 579, 754)] {
    line([NSPoint(x: x1, y: y), NSPoint(x: x2, y: y - 25)], stroke: ink, width: 12)
}
let plus = NSBezierPath(roundedRect: NSRect(x: 690, y: 714, width: 140, height: 140), xRadius: 34, yRadius: 34)
ice.setFill()
plus.fill()
NSColor.white.setFill()
NSBezierPath(rect: NSRect(x: 748, y: 739, width: 24, height: 90)).fill()
NSBezierPath(rect: NSRect(x: 715, y: 772, width: 90, height: 24)).fill()

image.unlockFocus()
guard let tiff = image.tiffRepresentation,
      let bitmap = NSBitmapImageRep(data: tiff),
      let png = bitmap.representation(using: .png, properties: [:]) else {
    fatalError("Could not render the PrepEd App Store icon.")
}
try FileManager.default.createDirectory(at: output.deletingLastPathComponent(), withIntermediateDirectories: true)
try png.write(to: output)
print("Generated 1024×1024 PrepEd app icon at \(output.path)")
