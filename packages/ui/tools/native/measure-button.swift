import AppKit
import Foundation

struct ButtonMeasurement: Encodable {
    let controlSize: String
    let fittingWidthPt: CGFloat
    let fittingHeightPt: CGFloat
    let cellDrawingWidthPt: CGFloat?
    let cellDrawingHeightPt: CGFloat?
    let configuredFontSizePt: CGFloat?
}

struct ButtonReport: Encodable {
    let operatingSystem: String
    let appearance: String
    let title: String
    let bezelStyle: String
    let measurements: [ButtonMeasurement]
}

let arguments = Array(CommandLine.arguments.dropFirst())
guard arguments.isEmpty || arguments == ["light"] || arguments == ["dark"] else {
    FileHandle.standardError.write(Data("Usage: xcrun swift measure-button.swift [light|dark]\n".utf8))
    exit(EXIT_FAILURE)
}

let appearanceName: NSAppearance.Name = arguments == ["dark"] ? .darkAqua : .aqua
guard let appearance = NSAppearance(named: appearanceName) else {
    FileHandle.standardError.write(Data("Could not load the requested AppKit appearance.\n".utf8))
    exit(EXIT_FAILURE)
}
let title = "Save"
let controlSizes: [(String, NSControl.ControlSize)] = [
    ("mini", .mini),
    ("small", .small),
    ("regular", .regular),
    ("large", .large),
]

var measurements: [ButtonMeasurement] = []
appearance.performAsCurrentDrawingAppearance {
    for (name, size) in controlSizes {
        let button = NSButton(title: title, target: nil, action: nil)
        button.appearance = appearance
        button.bezelStyle = .push
        button.controlSize = size
        let fittingSize = button.fittingSize
        button.setFrameSize(fittingSize)
        let drawingRect = button.cell?.drawingRect(forBounds: button.bounds)
        measurements.append(ButtonMeasurement(
            controlSize: name,
            fittingWidthPt: fittingSize.width,
            fittingHeightPt: fittingSize.height,
            cellDrawingWidthPt: drawingRect?.width,
            cellDrawingHeightPt: drawingRect?.height,
            configuredFontSizePt: button.font?.pointSize
        ))
    }
}

let report = ButtonReport(
    operatingSystem: ProcessInfo.processInfo.operatingSystemVersionString,
    appearance: appearanceName == .darkAqua ? "darkAqua" : "aqua",
    title: title,
    bezelStyle: "push",
    measurements: measurements
)
let encoder = JSONEncoder()
encoder.outputFormatting = [.prettyPrinted, .sortedKeys]
let data = try encoder.encode(report)
FileHandle.standardOutput.write(data)
FileHandle.standardOutput.write(Data([0x0A]))
